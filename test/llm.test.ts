import { env } from "cloudflare:test";
import { afterEach, describe, expect, it, vi } from "vitest";
import { generar, SinCupo } from "../src/llm";
import { NEURONS_HORA, TOPES_GROQ } from "../src/limites";
import { dentroDe, type Env } from "../src/index";

const MENSAJES = [{ role: "user" as const, content: "¿cómo entreno?" }];

function respuestaGroq(texto: string, total = 500) {
  return new Response(JSON.stringify({ choices: [{ message: { content: texto } }], usage: { prompt_tokens: total - 100, completion_tokens: 100, total_tokens: total } }), {
    headers: { "content-type": "application/json" },
  });
}

// El código usa el Durable Object "global"; cada test recibe uno propio para no heredar pausas ni cupo.
let n = 0;
function envFalso(ai = vi.fn(async () => ({ response: "respuesta de Workers AI" }))): Env {
  const real = (env as unknown as Env).ESTADO;
  const propio = `llm-${n++}`;
  const ESTADO = { get: real.get.bind(real), idFromName: () => real.idFromName(propio) } as unknown as Env["ESTADO"];
  return { ...(env as unknown as Env), GROQ_API_KEY: "test", ANTHROPIC_API_KEY: undefined, AI: { run: ai } as unknown as Ai, ESTADO };
}

afterEach(() => vi.restoreAllMocks());

describe("cadena de modelos", () => {
  it("usa el 120b cuando hay cupo", async () => {
    const f = vi.spyOn(globalThis, "fetch").mockResolvedValue(respuestaGroq("hola"));
    const r = await generar(envFalso(), MENSAJES);
    expect(r).toMatchObject({ texto: "hola", modelo: "openai/gpt-oss-120b" });
    expect(JSON.parse(String(f.mock.calls[0][1]?.body)).model).toBe("openai/gpt-oss-120b");
  });

  it("si el 120b da 429, lo pausa y responde con el 20b", async () => {
    vi.spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(new Response("rate limit", { status: 429, headers: { "retry-after": "7" } }))
      .mockResolvedValueOnce(respuestaGroq("desde el 20b"));
    const e = envFalso();
    const r = await generar(e, MENSAJES);
    expect(r).toMatchObject({ texto: "desde el 20b", modelo: "openai/gpt-oss-20b" });
    expect(r.intentos[0].resultado).toMatch(/429, pausado 7 s/);
    const cupo = (await e.ESTADO.get(e.ESTADO.idFromName("global")).cupo()) as Record<string, unknown>;
    expect(cupo.pausas).toEqual([expect.stringContaining("openai/gpt-oss-120b")]);
  });

  it("si Groq falla en los dos modelos, responde Workers AI", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response("caído", { status: 503 }));
    const ai = vi.fn(async () => ({ response: "respuesta de Workers AI" }));
    const r = await generar(envFalso(ai), MENSAJES);
    expect(r.modelo).toBe("@cf/openai/gpt-oss-120b");
    expect(ai).toHaveBeenCalledOnce();
  });

  it("sin cupo en ningún modelo: lanza SinCupo con la hora en que vuelve", async () => {
    const e = envFalso(vi.fn(async () => ({ response: "no debería llamarse" })));
    const est = e.ESTADO.get(e.ESTADO.idFromName("global"));
    const ahora = Date.now();
    for (const m of Object.keys(TOPES_GROQ)) for (let i = 0; i < TOPES_GROQ[m].rpm; i++) await est.reservar(m, 1, 0, ahora);
    await est.reservar("@cf/openai/gpt-oss-120b", 0, NEURONS_HORA - 1, ahora);
    const f = vi.spyOn(globalThis, "fetch");
    await expect(generar(e, MENSAJES)).rejects.toBeInstanceOf(SinCupo);
    expect(f).not.toHaveBeenCalled(); // no se llamó a nadie: se decidió con el presupuesto
  });

  it("ajusta la reserva con el uso real", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(respuestaGroq("ok", 321));
    const e = envFalso();
    await generar(e, MENSAJES);
    const cupo = (await e.ESTADO.get(e.ESTADO.idFromName("global")).cupo()) as Record<string, { minuto: string }>;
    expect(cupo["openai/gpt-oss-120b"].minuto).toBe(`1/${TOPES_GROQ["openai/gpt-oss-120b"].rpm} pedidos, 321/4000 tokens`);
  });
});

describe("Claude cortado", () => {
  const claude = (texto: string, stop_reason: string) =>
    new Response(
      JSON.stringify({ id: "m", type: "message", role: "assistant", model: "claude-haiku-5-5", content: [{ type: "text", text: texto }], stop_reason, stop_sequence: null, usage: { input_tokens: 10, output_tokens: 600 } }),
      { headers: { "content-type": "application/json" } },
    );

  it("Haiku tiene 600 tokens, Groq sigue en 450 y el texto cortado queda en los intentos", async () => {
    const limites: number[] = [];
    vi.spyOn(globalThis, "fetch").mockImplementation(async (url, init) => {
      limites.push(JSON.parse(String(init?.body)).max_tokens);
      return String(url).includes("anthropic") ? claude("Lo primero es", "max_tokens") : respuestaGroq("desde Groq");
    });
    const r = await generar({ ...envFalso(), ANTHROPIC_API_KEY: "test" }, MENSAJES);
    expect(r.texto).toBe("desde Groq");
    expect(limites).toEqual([600, 450]);
    expect(r.intentos[0]).toEqual({ modelo: "claude-haiku-5-5", resultado: "stop_reason max_tokens", texto_cortado: "Lo primero es" });
  });
});

describe("dentroDe", () => {
  const t0 = Date.UTC(2026, 11, 1, 14, 0);
  const seg = (n: number) => t0 + n * 1000;
  it("omite las partes en cero", () => {
    expect(dentroDe(seg(45), t0)).toBe("en 45 segundos");
    expect(dentroDe(seg(60), t0)).toBe("en 1 minuto");
    expect(dentroDe(seg(5 * 60 + 30), t0)).toBe("en 5 minutos y 30 segundos");
    expect(dentroDe(seg(3600), t0)).toBe("en 1 hora");
    expect(dentroDe(seg(2 * 3600 + 30), t0)).toBe("en 2 horas y 30 segundos");
    expect(dentroDe(seg(3600 + 5 * 60 + 1), t0)).toBe("en 1 hora, 5 minutos y 1 segundo");
  });
  it("nunca dice cero", () => {
    expect(dentroDe(t0 - 5000, t0)).toBe("en 1 segundo");
  });
});
