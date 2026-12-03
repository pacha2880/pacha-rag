// Llamadas a LLM con presupuesto: cada llamada reserva cupo en el Durable Object, se ajusta con el uso real
// y, si el modelo no tiene cupo o falla, pasa al siguiente de la cadena (Groq 120b → Groq 20b → Workers AI).
import type { Env } from "./index";
import {
  CADENA,
  MAX_TOKENS_RESPUESTA,
  MODELO_WORKERS_AI,
  NEURONS_POR_TOKEN_IN,
  NEURONS_POR_TOKEN_OUT,
  estimarTokens,
} from "./limites";

export type Mensaje = { role: "system" | "user" | "assistant"; content: string };
export type Uso = { prompt_tokens: number; completion_tokens: number; total_tokens: number };
export type Intento = { modelo: string; resultado: string };
export type RespuestaLLM = { texto: string; modelo: string; uso?: Uso; intentos: Intento[] };

/** Ningún modelo tuvo cupo: `hastaMs` es cuándo vuelve a haber. */
export class SinCupo extends Error {
  constructor(
    public hastaMs: number,
    public intentos: Intento[],
  ) {
    super("sin cupo en ningún modelo");
  }
}

class Error429 extends Error {
  constructor(public retryAfterSeg: number | null) {
    super("429");
  }
}

const estado = (env: Env) => env.ESTADO.get(env.ESTADO.idFromName("global"));

async function llamarGroq(env: Env, modelo: string, mensajes: Mensaje[], max_tokens: number, json: boolean) {
  if (!env.GROQ_API_KEY) throw new Error("falta GROQ_API_KEY");
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: { authorization: `Bearer ${env.GROQ_API_KEY}`, "content-type": "application/json" },
    body: JSON.stringify({
      model: modelo,
      messages: mensajes,
      max_tokens,
      temperature: 0.3,
      reasoning_effort: "low",
      ...(json ? { response_format: { type: "json_object" } } : {}),
    }),
  });
  if (res.status === 429) {
    const ra = Number(res.headers.get("retry-after"));
    throw new Error429(Number.isFinite(ra) && ra > 0 ? ra : null);
  }
  if (!res.ok) throw new Error(`HTTP ${res.status} ${(await res.text()).slice(0, 200)}`);
  const j = (await res.json()) as { choices: { message: { content: string } }[]; usage?: Uso };
  return { texto: j.choices[0]?.message?.content ?? "", uso: j.usage };
}

async function llamarWorkersAI(env: Env, mensajes: Mensaje[], max_tokens: number) {
  const r = (await env.AI.run(MODELO_WORKERS_AI as never, {
    input: mensajes,
    max_tokens,
    reasoning: { effort: "low" },
  } as never)) as unknown as {
    output?: { type: string; content?: { text: string }[] }[];
    response?: string;
    usage?: { input_tokens?: number; output_tokens?: number; prompt_tokens?: number; completion_tokens?: number };
  };
  const texto =
    r.response ?? r.output?.filter((o) => o.type === "message").flatMap((o) => o.content?.map((c) => c.text) ?? []).join("") ?? "";
  const tin = r.usage?.input_tokens ?? r.usage?.prompt_tokens;
  const tout = r.usage?.output_tokens ?? r.usage?.completion_tokens;
  const uso = tin !== undefined && tout !== undefined ? { prompt_tokens: tin, completion_tokens: tout, total_tokens: tin + tout } : undefined;
  return { texto, uso };
}

/**
 * Prueba los modelos en orden. Cada intento reserva cupo; si no hay, pasa al siguiente sin llamar.
 * Lanza SinCupo si ninguno pudo responder.
 */
export async function generar(
  env: Env,
  mensajes: Mensaje[],
  opts: { modelos?: readonly string[]; max_tokens?: number; json?: boolean } = {},
): Promise<RespuestaLLM> {
  const modelos = opts.modelos ?? CADENA;
  const max_tokens = opts.max_tokens ?? MAX_TOKENS_RESPUESTA;
  const entrada = estimarTokens(mensajes.map((m) => m.content).join("\n"));
  const est = estado(env);
  const intentos: Intento[] = [];
  let hastaMs = Infinity;

  for (const modelo of modelos) {
    const esWAI = modelo === MODELO_WORKERS_AI;
    const neurons = esWAI ? entrada * NEURONS_POR_TOKEN_IN + max_tokens * NEURONS_POR_TOKEN_OUT : 0;
    const reserva = await est.reservar(modelo, entrada + max_tokens, neurons);
    if (!reserva.ok) {
      intentos.push({ modelo, resultado: `sin cupo (${reserva.motivo})` });
      hastaMs = Math.min(hastaMs, reserva.hastaMs);
      continue;
    }
    try {
      const r = esWAI ? await llamarWorkersAI(env, mensajes, max_tokens) : await llamarGroq(env, modelo, mensajes, max_tokens, !!opts.json);
      if (!r.texto.trim()) throw new Error("respuesta vacía");
      if (r.uso) {
        const n = esWAI ? r.uso.prompt_tokens * NEURONS_POR_TOKEN_IN + r.uso.completion_tokens * NEURONS_POR_TOKEN_OUT : 0;
        await est.ajustar(reserva.id, r.uso.total_tokens, n);
      }
      intentos.push({ modelo, resultado: "ok" });
      return { texto: r.texto, modelo, uso: r.uso, intentos };
    } catch (e) {
      if (e instanceof Error429) {
        // Groq no cobra un 429: se libera la reserva y se pausa el modelo.
        await est.cancelar(reserva.id);
        const hasta = Date.now() + (e.retryAfterSeg ?? 60) * 1000;
        await est.pausar(modelo, hasta);
        hastaMs = Math.min(hastaMs, hasta);
        intentos.push({ modelo, resultado: `429, pausado ${e.retryAfterSeg ?? 60} s` });
      } else {
        // Error de red o del proveedor: la estimación queda reservada (pudo haber consumido) y seguimos.
        intentos.push({ modelo, resultado: `error: ${e instanceof Error ? e.message : String(e)}` });
      }
    }
  }
  throw new SinCupo(Number.isFinite(hastaMs) ? hastaMs : Date.now() + 60_000, intentos);
}
