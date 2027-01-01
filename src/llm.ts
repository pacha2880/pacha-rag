// Llamadas a LLM con presupuesto: cada llamada reserva cupo en el Durable Object, se ajusta con el uso real
// y, si el modelo no tiene cupo o falla, pasa al siguiente de la cadena (Groq 120b → Groq 20b → Workers AI).
import Anthropic from "@anthropic-ai/sdk";
import type { Env } from "./index";
import {
  CADENA,
  MAX_TOKENS_RESPUESTA,
  MAX_TOKENS_RESPUESTA_HAIKU,
  MODELO_WORKERS_AI,
  NEURONS_POR_TOKEN_IN,
  NEURONS_POR_TOKEN_OUT,
  estimarTokens,
} from "./limites";

export type Mensaje = { role: "system" | "user" | "assistant"; content: string };
export type Uso = { prompt_tokens: number; completion_tokens: number; total_tokens: number };
/** `texto_cortado`: lo que Claude alcanzó a escribir en un intento descartado (queda en el registro). */
export type Intento = { modelo: string; resultado: string; texto_cortado?: string };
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

/** Cómo se llama a Claude: sin razonamiento y con esfuerzo bajo por defecto (veredicto del debate, 10-dic). */
export type OpcionesClaude = { thinking?: "disabled" | "adaptive"; effort?: "low" | "medium" | "high" };

class SinTerminar extends Error {
  constructor(
    public motivo: string,
    public uso?: Uso,
    public texto = "",
  ) {
    super(motivo);
  }
}

async function llamarAnthropic(env: Env, modelo: string, mensajes: Mensaje[], max_tokens: number, o: OpcionesClaude = {}) {
  if (!env.ANTHROPIC_API_KEY) throw new Error("falta ANTHROPIC_API_KEY");
  // Sin reintentos del SDK: si falla, la cadena pasa al siguiente modelo.
  const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY, maxRetries: 0, timeout: 12_000 });
  const system = mensajes.filter((m) => m.role === "system").map((m) => m.content).join("\n\n");
  const resto = mensajes.filter((m) => m.role !== "system").map((m) => ({ role: m.role as "user" | "assistant", content: m.content }));
  try {
    const r = await client.messages.create({
      model: modelo,
      max_tokens,
      ...(system ? { system } : {}),
      messages: resto,
      thinking: o.thinking === "adaptive" ? { type: "adaptive" } : { type: "disabled" },
      output_config: { effort: o.effort ?? "low" },
    });
    const uso: Uso = {
      prompt_tokens: r.usage.input_tokens,
      completion_tokens: r.usage.output_tokens,
      total_tokens: r.usage.input_tokens + r.usage.output_tokens,
    };
    const texto = r.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("");
    // Cortada por max_tokens o rechazada: no sirve, pero se cobró → se ajusta el cupo y se pasa al siguiente.
    if (r.stop_reason === "max_tokens" || r.stop_reason === "refusal") throw new SinTerminar(`stop_reason ${r.stop_reason}`, uso, texto);
    return { texto, uso, stop_reason: r.stop_reason };
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError) {
      const ra = Number(e.headers?.get?.("retry-after"));
      throw new Error429(Number.isFinite(ra) && ra > 0 ? ra : null);
    }
    if (e instanceof Anthropic.APIError && e.status === 529) throw new Error429(30); // sobrecargado: pausa corta
    throw e;
  }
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
  opts: { modelos?: readonly string[]; max_tokens?: number; json?: boolean; claude?: OpcionesClaude } = {},
): Promise<RespuestaLLM> {
  const modelos = opts.modelos ?? CADENA;
  const entrada = estimarTokens(mensajes.map((m) => m.content).join("\n"));
  const est = estado(env);
  const intentos: Intento[] = [];
  let hastaMs = Infinity;

  for (const modelo of modelos) {
    const esWAI = modelo === MODELO_WORKERS_AI;
    const esClaude = modelo.startsWith("claude-");
    const max_tokens = opts.max_tokens ?? (esClaude ? MAX_TOKENS_RESPUESTA_HAIKU : MAX_TOKENS_RESPUESTA);
    if (esClaude && !env.ANTHROPIC_API_KEY) {
      // Sin key (tests, entorno local): Claude no participa y la cadena sigue como antes.
      continue;
    }
    const neurons = esWAI ? entrada * NEURONS_POR_TOKEN_IN + max_tokens * NEURONS_POR_TOKEN_OUT : 0;
    const reserva = await est.reservar(modelo, entrada + max_tokens, neurons);
    if (!reserva.ok) {
      intentos.push({ modelo, resultado: `sin cupo (${reserva.motivo})` });
      hastaMs = Math.min(hastaMs, reserva.hastaMs);
      continue;
    }
    try {
      const r = esWAI
        ? await llamarWorkersAI(env, mensajes, max_tokens)
        : esClaude
          ? await llamarAnthropic(env, modelo, mensajes, max_tokens, opts.claude)
          : await llamarGroq(env, modelo, mensajes, max_tokens, !!opts.json);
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
      } else if (e instanceof SinTerminar) {
        // Claude cortó (max_tokens) o rechazó: se cobró, se ajusta el cupo y se prueba el siguiente.
        if (e.uso) await est.ajustar(reserva.id, e.uso.total_tokens, 0);
        intentos.push({ modelo, resultado: e.motivo, ...(e.texto ? { texto_cortado: e.texto } : {}) });
      } else {
        // Anthropic rechazó el pedido con un 4xx (p. ej. un parámetro inválido): no consumió, se libera la reserva.
        // Cualquier otro error (red, 5xx) deja la estimación reservada (pudo haber consumido) y seguimos.
        if (e instanceof Anthropic.APIError && typeof e.status === "number" && e.status >= 400 && e.status < 500) await est.cancelar(reserva.id);
        intentos.push({ modelo, resultado: `error: ${e instanceof Error ? e.message : String(e)}` });
      }
    }
  }
  throw new SinCupo(Number.isFinite(hastaMs) ? hastaMs : Date.now() + 60_000, intentos);
}
