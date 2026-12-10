// Búsqueda híbrida: reescritura ES+EN → Vectorize (significado) + FTS5/BM25 (palabras) → RRF → prioridad por fuente.
import type { Env } from "./index";
import { MODELO_EMBEDDINGS } from "./ingesta";
import { generar } from "./llm";
import { MAX_TOKENS_REESCRITURA, MODELO_REESCRITURA } from "./limites";

export type Resultado = {
  id: string;
  fuente: string;
  tipo: string;
  titulo: string;
  ref: string;
  contexto: string | null;
  texto: string;
  puntaje: number;
};

const K_RRF = 60; // constante estándar de Reciprocal Rank Fusion
const TOP_CADA = 20;
const MAX_POR_FUENTE = 2;
const MAX_COMUNIDAD = 2; // como máximo 2 chunks de blogs de Codeforces entre los 5

/** Eventos con nombre propio (corpus/eventos/*.md). Agregar aquí cada evento nuevo. */
const EVENTOS = [{ fuente: "sansicup2026", alias: /sans[ií]\s*-?\s*cup|sansicup/i }];

// El bot es un coach: lo propio (PachaBook, tesis) pesa más que la literatura y las fichas de libros.
const PESO: Record<string, number> = {
  evento: 1.5, // datos de concursos (SanSi Cup): si la pregunta es sobre el evento, manda
  consejo: 1.3,
  comentario: 1.2,
  "pachabook-otro": 1.1,
  tesis: 1.15,
  articulo: 1.0,
  "libro-ficha": 0.9,
  comunidad: 0.85, // blogs muy votados de Codeforces: aportan, pero no tapan lo de Pacha
};

export type Consultas = {
  es: string;
  en: string;
  palabras: string[];
  intencion: "pregunta" | "charla";
  /** true si la pregunta continúa la conversación previa ("¿y eso cómo?"); solo entonces se usa la memoria. */
  seguimiento: boolean;
  nota?: string;
  tokens?: number;
};
export type Intercambio = { pregunta: string; respuesta: string };

/** Reescribe la pregunta en una consulta en español, otra en inglés y palabras clave para BM25. */
export async function reescribir(env: Env, pregunta: string, previo: Intercambio | null = null): Promise<Consultas> {
  const base = { es: pregunta, en: pregunta, palabras: [] as string[], intencion: "pregunta" as const, seguimiento: false };
  try {
    // Solo el 20b: si no tiene cupo, se busca con la pregunta tal cual en vez de gastar el respaldo.
    const r = await generar(env, [
      {
        role: "system",
        content:
          "Reescribes preguntas sobre programación competitiva (ICPC) para un buscador. Responde SOLO un JSON: " +
          '{"intencion": "pregunta" o "charla", "es": "consulta en español", "en": "same query in English", "palabras": ["3 a 8 términos clave, en español e inglés"]}. ' +
          'intencion = "pregunta" si pide consejo, información u opinión sobre entrenar, estudiar, concursos (ICPC, SanSi Cup, Codeforces), ' +
          'motivación, nervios o cansancio por entrenar; "charla" si es conversación casual, broma, saludo u otro tema sin relación con eso. ' +
          'Si hay CONVERSACIÓN PREVIA: agrega "seguimiento": true solo si la pregunta nueva la continúa ("¿y eso cómo?", "dame más detalle", "¿y para la SanSi?"), ' +
          'y entonces escribe consultas autónomas que incluyan el tema del que se habla; si es un tema nuevo, "seguimiento": false e ignora la conversación previa.',
      },
      {
        role: "user",
        content: previo
          ? `CONVERSACIÓN PREVIA\nPregunta: ${previo.pregunta}\nRespuesta (inicio): ${previo.respuesta.slice(0, 250)}\n\nPREGUNTA NUEVA: ${pregunta}`
          : pregunta,
      },
    ], { modelos: [MODELO_REESCRITURA], max_tokens: MAX_TOKENS_REESCRITURA, json: true });
    const j = JSON.parse(r.texto);
    return {
      es: typeof j.es === "string" && j.es ? j.es : pregunta,
      en: typeof j.en === "string" && j.en ? j.en : pregunta,
      palabras: Array.isArray(j.palabras) ? j.palabras.filter((p: unknown) => typeof p === "string").slice(0, 8) : [],
      intencion: j.intencion === "charla" ? "charla" : "pregunta",
      seguimiento: !!previo && j.seguimiento === true,
      tokens: r.uso?.total_tokens,
    };
  } catch (e) {
    const nota = `sin reescritura: ${e instanceof Error ? e.message : String(e)}`;
    console.warn(nota);
    return { ...base, nota };
  }
}

/** Expresión FTS5 segura: cada término entre comillas, unidos con OR. */
export function consultaFts(terminos: string[]): string | null {
  const limpios = [...new Set(terminos.flatMap((t) => t.toLowerCase().split(/[^\p{L}\p{N}]+/u)).filter((t) => t.length >= 3))];
  return limpios.length ? limpios.map((t) => `"${t}"`).join(" OR ") : null;
}

export async function buscar(
  env: Env,
  pregunta: string,
  k = 5,
  previas?: Consultas,
): Promise<{ consultas: Consultas; resultados: Resultado[] }> {
  const consultas = previas ?? (await reescribir(env, pregunta));

  // 1) Significado: una búsqueda por cada idioma.
  const emb = (await env.AI.run(MODELO_EMBEDDINGS, { queries: [consultas.es, consultas.en] } as never)) as unknown as {
    data: number[][];
  };
  const vec = await Promise.all(emb.data.map((v) => env.VECTORIZE.query(v, { topK: TOP_CADA })));

  // 2) Palabras: BM25 sobre título + contexto + texto.
  const fts = consultaFts([pregunta, consultas.es, consultas.en, ...consultas.palabras]);
  const bm25 = fts
    ? (
        await env.DB.prepare(`SELECT id FROM chunks_fts WHERE chunks_fts MATCH ? ORDER BY bm25(chunks_fts) LIMIT ?`)
          .bind(fts, TOP_CADA)
          .all<{ id: string }>()
      ).results.map((r) => r.id)
    : [];

  // 3) Reciprocal Rank Fusion.
  const puntos = new Map<string, number>();
  const sumar = (ids: string[]) => ids.forEach((id, i) => puntos.set(id, (puntos.get(id) ?? 0) + 1 / (K_RRF + i + 1)));
  vec.forEach((r) => sumar(r.matches.map((m) => m.id)));
  sumar(bm25);
  if (!puntos.size) return { consultas, resultados: [] };

  // 4) Traer los chunks y aplicar la prioridad por tipo de fuente.
  const ids = [...puntos.keys()];
  const filas = (
    await env.DB.prepare(
      `SELECT id, fuente, tipo, titulo, ref, contexto, texto FROM chunks WHERE id IN (${ids.map(() => "?").join(",")})`,
    )
      .bind(...ids)
      .all<Omit<Resultado, "puntaje">>()
  ).results;
  const ordenados = filas
    .map((f) => ({ ...f, puntaje: (puntos.get(f.id) ?? 0) * (PESO[f.tipo] ?? 1) }))
    .sort((a, b) => b.puntaje - a.puntaje);
  // Entidades: si la pregunta nombra un evento (p. ej. "sansi cup"), sus 2 chunks más afines entran sí o sí.
  // Sin esto, la fusión los entierra cuando la búsqueda por significado no los trae.
  const evento = EVENTOS.find((e) => e.alias.test(pregunta) || e.alias.test(consultas.es));
  const eventos = evento
    ? (
        await env.DB.prepare(
          `SELECT c.id, c.fuente, c.tipo, c.titulo, c.ref, c.contexto, c.texto
             FROM chunks c LEFT JOIN chunks_fts f ON f.id = c.id AND chunks_fts MATCH ?
            WHERE c.fuente = ?
            ORDER BY CASE WHEN f.id IS NULL THEN 1 ELSE 0 END, bm25(chunks_fts) LIMIT 3`,
        )
          .bind(consultaFts([consultas.es, ...consultas.palabras]) ?? '""', evento.fuente)
          .all<Omit<Resultado, "puntaje">>()
      ).results.map((f) => ({ ...f, puntaje: 1 }))
    : [];

  // Diversidad: como máximo MAX_POR_FUENTE chunks de una misma fuente (si no, un libro largo tapa al PachaBook).
  const porFuente = new Map<string, number>();
  const resultados: Resultado[] = [];
  const vistos = new Set<string>();
  for (const r of [...eventos, ...ordenados]) {
    if (vistos.has(r.id)) continue;
    vistos.add(r.id);
    const n = porFuente.get(r.fuente) ?? 0;
    if (n >= MAX_POR_FUENTE && r.tipo !== "evento") continue; // el evento nombrado trae hasta 3 secciones
    if (r.tipo === "comunidad" && resultados.filter((x) => x.tipo === "comunidad").length >= MAX_COMUNIDAD) continue;
    porFuente.set(r.fuente, n + 1);
    resultados.push(r);
    if (resultados.length === k) break;
  }
  // Lo de la comunidad va al final: el modelo lee primero lo de Pacha y lo usa como base.
  const orden = [...resultados.filter((r) => r.tipo !== "comunidad"), ...resultados.filter((r) => r.tipo === "comunidad")];
  return { consultas, resultados: orden };
}
