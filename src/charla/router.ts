// Router semántico (patrón de aurelio-labs/semantic-router): el embedding del mensaje se compara con
// ejemplos de cada categoría (índice Vectorize `pacha-charla`, ids "<categoria>~<n>").
// Puntaje de una categoría = promedio de sus 3 ejemplos más parecidos. Calibrado en charla/borrador/.
import type { Env } from "../index";
import { MODELO_EMBEDDINGS } from "../ingesta";
import { PIDE_CONSEJO, RISA, reglaFija } from "./disparo";

export const UMBRAL = 0.45; // por debajo, ninguna categoría de charla gana: va al RAG
export const MARGEN_CORPUS = 0; // si el corpus se parece más que la mejor charla (+ margen), va al RAG
export const CORPUS_CONSEJO = 0.45; // pide consejo y se parece al corpus → RAG
export const CORPUS_NO_CHARLA = 0.5; // si el mensaje se parece así al corpus, la reescritura no lo manda a charla (#103)
export const MARGEN_PREGUNTA = 0.03; // si «pregunta» queda a menos de esto de la mejor charla, gana pregunta (el RAG igual detecta charla)
// Con menos de esto, la frase fija casi siempre sale fuera de lugar (revisión del 1-ene: «ahora hasta el 6» → «Chau chau»).
export const UMBRAL_FRASE = 0.6;
// Estas contestan con su frase aunque el parecido sea bajo: son temas donde no conviene improvisar.
const SIEMPRE_FRASE = new Set(["crisis", "animo_bajo", "system_prompt", "jailbreak", "doble_sentido"]);
const TOP_POR_CATEGORIA = 3;
const TOPK = 100;

export type Clasificacion = {
  categoria: string; // "pregunta" = va al RAG
  por: "fija" | "consejo" | "router" | "umbral" | "corpus" | "desempate" | "risa" | "vacio" | "error";
  puntajes?: Record<string, number>;
  corpus?: number;
};

export const categoriaDeId = (id: string) => id.slice(0, id.indexOf("~"));

/** Promedio de los TOP mejores por categoría (si una tiene menos, se rellena con el peor puntaje visto). */
export function puntajesPorCategoria(matches: { id: string; score: number }[]): Record<string, number> {
  const por = new Map<string, number[]>();
  for (const m of matches) {
    const c = categoriaDeId(m.id);
    if (!c) continue;
    const xs = por.get(c) ?? [];
    if (xs.length < TOP_POR_CATEGORIA) xs.push(m.score);
    por.set(c, xs);
  }
  const piso = matches.length ? Math.min(...matches.map((m) => m.score)) : 0;
  const out: Record<string, number> = {};
  for (const [c, xs] of por) {
    while (xs.length < TOP_POR_CATEGORIA) xs.push(piso);
    out[c] = xs.reduce((a, b) => a + b, 0) / xs.length;
  }
  return out;
}

export function decidir(puntajes: Record<string, number>, corpus: number, pide: boolean): Clasificacion {
  if (pide && corpus >= CORPUS_CONSEJO) return { categoria: "pregunta", por: "consejo", puntajes, corpus };
  const [mejor] = Object.entries(puntajes).sort((a, b) => b[1] - a[1]);
  if (!mejor || mejor[0] === "pregunta") return { categoria: "pregunta", por: "router", puntajes, corpus };
  if (mejor[1] < UMBRAL) return { categoria: "pregunta", por: "umbral", puntajes, corpus };
  if ((puntajes.pregunta ?? 0) >= mejor[1] - MARGEN_PREGUNTA) return { categoria: "pregunta", por: "desempate", puntajes, corpus };
  if (corpus - mejor[1] > MARGEN_CORPUS) return { categoria: "pregunta", por: "corpus", puntajes, corpus };
  return { categoria: mejor[0], por: "router", puntajes, corpus };
}

export async function embeber(env: Env, textos: string[]): Promise<number[][]> {
  const r = (await env.AI.run(MODELO_EMBEDDINGS, { queries: textos } as never)) as unknown as { data: number[][] };
  return r.data;
}

/**
 * `completo`: el mensaje sin «maestro» (para las reglas fijas); `texto`: además sin risas ni saludo inicial.
 * Si algo falla (Workers AI, Vectorize), va al RAG como antes.
 */
export async function clasificar(env: Env, completo: string, texto: string): Promise<Clasificacion> {
  if (!completo) return { categoria: "saludo", por: "vacio" };
  const fija = reglaFija(completo);
  if (fija) return { categoria: fija, por: "fija" };
  try {
    const [v] = await embeber(env, [texto]);
    const [charla, corpus] = await Promise.all([
      env.VECTORIZE_CHARLA.query(v, { topK: TOPK }),
      env.VECTORIZE.query(v, { topK: 1 }),
    ]);
    const d = decidir(puntajesPorCategoria(charla.matches), corpus.matches[0]?.score ?? 0, PIDE_CONSEJO.test(completo));
    // "jajaja me mataste": la crisis solo la decide la regla fija; con risas, el router no la elige.
    RISA.lastIndex = 0;
    if (d.categoria === "crisis" && RISA.test(completo)) return { ...d, categoria: "risa", por: "risa" };
    return d;
  } catch (e) {
    console.error("router de charla", e);
    return { categoria: "pregunta", por: "error" };
  }
}

/** El router eligió una frase con poca seguridad: mejor que conteste Haiku, que sí lee el mensaje. */
export const fraseDudosa = (c: Clasificacion) =>
  c.por === "router" && c.categoria !== "pregunta" && !SIEMPRE_FRASE.has(c.categoria) && (c.puntajes?.[c.categoria] ?? 1) < UMBRAL_FRASE;

/** Para el registro: las 3 categorías con más puntaje. */
export const top3 = (p?: Record<string, number>) =>
  p ? Object.fromEntries(Object.entries(p).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([c, s]) => [c, Math.round(s * 1000) / 1000])) : undefined;
