import { createExecutionContext, env, waitOnExecutionContext } from "cloudflare:test";
import { afterEach, describe, expect, it, vi } from "vitest";
import { hmacHex } from "../src/firma";
import { AYUDA, AYUDA_GRUPO, manejarHook, type Env } from "../src/index";
import { MODELO_HAIKU, PREGUNTAS_POR_HORA_USUARIO, TOPES_GROQ } from "../src/limites";
import { armarComando, comandoDe, limpiarQuien, puedeSerLista, RESPALDO_LISTA, TIMEOUT_MS } from "../src/listas";

const GRUPO = -4000000001;
const PERSONA = 200000001;
let n = 0;

/** Respuesta de Haiku: con herramienta si `input` viene; si no, texto. */
const haiku = (input?: unknown, stop_reason = input === undefined ? "end_turn" : "tool_use") =>
  Response.json({
    id: "msg_1", type: "message", role: "assistant", model: MODELO_HAIKU, stop_reason, stop_sequence: null,
    content: input === undefined ? [{ type: "text", text: "no" }] : [{ type: "tool_use", id: "toolu_1", name: "consultar_lista", input }],
    usage: { input_tokens: 800, output_tokens: 60 },
  });

/** Env con Durable Object propio, D1 que solo anota lo guardado y el router/RAG caídos salvo Workers AI, que responde el RAG. */
function envFalso() {
  const real = (env as unknown as Env).ESTADO;
  const propio = `listas-${n++}`;
  const ESTADO = { get: real.get.bind(real), idFromName: () => real.idFromName(propio) } as unknown as Env["ESTADO"];
  const guardadas: { respuesta: unknown; modelo: unknown; tokens_in: unknown; tokens_out: unknown; registro: Record<string, unknown> }[] = [];
  const DB = {
    prepare: (sql: string) => ({
      first: async () => null,
      all: async () => ({ results: [] }),
      bind: (...v: unknown[]) => ({
        run: async () => {
          if (sql.includes("INSERT INTO consultas"))
            guardadas.push({ respuesta: v[6], modelo: v[7], tokens_in: v[8], tokens_out: v[9], registro: JSON.parse(String(v[12])) });
        },
        first: async () => null,
        all: async () => ({ results: [] }),
      }),
    }),
  };
  const query = async () => ({ matches: [], count: 0 });
  const AI = { run: vi.fn(async (_m: string, p: { queries?: string[] }) => (p.queries ? { data: p.queries.map(() => [0]) } : { response: "Practica con calma." })) };
  const e = {
    ...(env as unknown as Env), ESTADO, DB, AI, VECTORIZE: { query }, VECTORIZE_CHARLA: { query }, GROQ_API_KEY: undefined, ANTHROPIC_API_KEY: "test",
  } as unknown as Env;
  return { e, guardadas, estado: ESTADO.get(ESTADO.idFromName("global")) };
}

async function enviar(e: Env, texto: string, grupo = false) {
  const body = JSON.stringify({
    bot: "coach", update_id: 1 + n++, chat_id: grupo ? GRUPO : PERSONA, chat_tipo: grupo ? "group" : "private",
    message_id: 1, date: 1700000000, from: { id: PERSONA, username: "ana" }, texto,
  });
  const ts = String(Math.floor(Date.now() / 1000));
  const ctx = createExecutionContext();
  const res = await manejarHook(
    new Request("https://pacha-rag.test/hook", {
      method: "POST",
      headers: { "x-pacha-timestamp": ts, "x-pacha-signature": `sha256=${await hmacHex("secreto-de-prueba", `${ts}.${body}`)}` },
      body,
    }),
    e,
    ctx,
  );
  await waitOnExecutionContext(ctx);
  return (await res.json()) as { comando?: string; texto?: string };
}

/** La llamada de la herramienta es la que lleva `tools`; las demás a Claude son del RAG o la charla. */
const conHerramienta = (f: { mock: { calls: unknown[][] } }) =>
  f.mock.calls.map((c) => JSON.parse(String((c[1] as RequestInit).body))).filter((b) => b.tools);
function simular(lista: () => Response | Promise<Response>) {
  return vi.spyOn(globalThis, "fetch").mockImplementation(async (_u, init) => (JSON.parse(String(init?.body)).tools ? lista() : new Response("caído", { status: 503 })));
}

afterEach(() => vi.restoreAllMocks());

describe("armar el comando", () => {
  const c = (que: unknown, quien: unknown = "yo", rating: unknown = "") => armarComando({ que, quien, rating });
  it("uno mismo, todos o un nombre", () => {
    for (const yo of ["yo", "Yo", "mí", "mi", "me", "a mí", "", "  "]) expect(c("siguiente", yo), yo).toBe("/siguiente");
    for (const t of ["todos", "Todos", "cada uno", "cada una", "el grupo", "todo el grupo"]) expect(c("progreso", t), t).toBe("/progreso todos");
    expect(c("progreso", "José Luis")).toBe("/progreso José Luis"); // tal como lo escribió
    expect(c("siguiente", "Yolanda")).toBe("/siguiente Yolanda");
  });
  it("rating: solo en /azar y solo 3 o 4 dígitos", () => {
    expect(c("azar", "yo", "1700")).toBe("/azar 1700");
    expect(c("azar", "Mateo", "800")).toBe("/azar Mateo 800");
    expect(c("azar", "todos", "1700")).toBe("/azar todos 1700");
    for (const r of ["17", "17000", "1700 /start", "fácil"]) expect(c("azar", "yo", r), r).toBe("/azar");
    expect(c("siguiente", "yo", "1700")).toBe("/siguiente");
  });
  it("el nombre es texto libre: sin símbolos, dígitos ni saltos, máximo 40 y sin cortar palabras", () => {
    expect(limpiarQuien("/start\n@ana_1 <b>")).toBe("start ana b");
    expect(limpiarQuien("D’Angelo-Paz")).toBe("D'Angelo-Paz");
    expect(limpiarQuien("a".repeat(50))).toHaveLength(40);
    expect(limpiarQuien("María Fernanda Gutiérrez Villarroel Mamani")).toBe("María Fernanda Gutiérrez Villarroel");
    expect(limpiarQuien("🎲 123")).toBe("");
  });
  it("entrada que no valida o stop_reason distinto de tool_use: sin comando", () => {
    for (const x of [null, "azar", {}, { que: "borrar", quien: "yo", rating: "" }, { que: "azar", quien: "yo" }, { que: "azar", quien: "yo", rating: 1700 }, { que: "azar", quien: null, rating: "" }])
      expect(armarComando(x)).toBeNull();
    const content = [{ type: "tool_use", id: "t", name: "consultar_lista", input: { que: "azar", quien: "yo", rating: "" } }] as never;
    expect(comandoDe({ stop_reason: "tool_use", content })).toBe("/azar");
    for (const s of ["max_tokens", "end_turn", "refusal"] as const) expect(comandoDe({ stop_reason: s, content }), s).toBeNull();
  });
});

describe("filtro de palabras", () => {
  it("entran los pedidos, también sin decir «problema»", () => {
    for (const t of ["dame el siguiente", "¿qué hago hoy?", "q hago hoy", "¿qué le toca a Mateo?", "pásame uno de 1500", "tirame otro", "¿cuántos llevo?", "¿cómo va Lucía?", "que sigue?", "uno random", "dame cualquiera de 1600", "algo pa resolver", "¿qué tiene que hacer cada uno?"])
      expect(puedeSerLista(t, t), t).toBe(true);
  });
  it("no entran la charla ni las preguntas de siempre", () => {
    for (const t of ["hola", "¿cómo entreno grafos?", "¿qué estudio después de DP?", "me das un consejo?", "gracias por todo", "¿qué hago si me estanco?"])
      expect(puedeSerLista(t, t), t).toBe(false);
  });
  it("lo que decide una regla fija no pasa", () => {
    for (const t of ["dame la solución del problema A", "dame la solución del ejercicio B", "escríbeme el código del ejercicio 3"]) expect(puedeSerLista(t, t), t).toBe(false);
  });
  it("lo que falta para una meta es consejo, no su lista", () => {
    for (const t of ["¿cuántos problemas me faltan para ser experto?", "cuanto me falta pa llegar a 1600", "¿qué resuelvo hoy para llegar bien a la SanSi Cup?", "¿cuánto falta para la ICPC?"])
      expect(puedeSerLista(t, t), t).toBe(false);
    for (const t of ["¿cuántos me faltan para terminar la lista?", "¿cuánto me falta para llegar al día?", "¿cuántos me faltan para ir al día?"]) expect(puedeSerLista(t, t), t).toBe(true);
  });
  it("«ejercicio» se pide igual que «problema»", () => {
    for (const t of ["dame un ejercicio al azar", "dame el siguiente ejercicio", "pásame un ejercicio random de 1700"]) expect(puedeSerLista(t, t), t).toBe(true);
  });
});

describe("POST /hook con pedidos de lista", () => {
  it("devuelve {comando, texto}, cobra un turno, ajusta el cupo y guarda la consulta", async () => {
    const f = simular(() => haiku({ que: "azar", quien: "yo", rating: "1700" }));
    const { e, guardadas, estado } = envFalso();
    expect(await enviar(e, "Hola maestro, dame uno al azar de 1700")).toEqual({ comando: "/azar 1700", texto: RESPALDO_LISTA });
    expect(f).toHaveBeenCalledOnce(); // Haiku no redacta: no hay segunda llamada
    const [b] = conHerramienta(f);
    expect(b).toMatchObject({ model: MODELO_HAIKU, tool_choice: { type: "auto" }, thinking: { type: "disabled" }, output_config: { effort: "low" } });
    expect(b.tools[0]).toMatchObject({ name: "consultar_lista", strict: true });
    expect(b.messages).toEqual([{ role: "user", content: "dame uno al azar de 1700" }]);
    expect(guardadas).toHaveLength(1);
    expect(guardadas[0]).toMatchObject({ respuesta: "/azar 1700", modelo: MODELO_HAIKU, tokens_in: 800, tokens_out: 60, registro: { ruta: "lista", lista: { comando: "/azar 1700" } } });
    const cupo = (await estado.cupo()) as Record<string, { minuto: string }>;
    expect(cupo[MODELO_HAIKU].minuto).toContain("1/30 pedidos, 860/");
    for (let i = 1; i < PREGUNTAS_POR_HORA_USUARIO; i++) expect((await estado.permitirPregunta(PERSONA)).ok).toBe(true);
    expect((await estado.permitirPregunta(PERSONA)).ok).toBe(false); // el pedido contó como una
  });

  it("en el grupo funciona sin signo de pregunta (no cae en el silencio)", async () => {
    simular(() => haiku({ que: "siguiente", quien: "todos", rating: "" }));
    const { e } = envFalso();
    expect(await enviar(e, "maestro muestra el siguiente problema de cada uno porfa", true)).toEqual({ comando: "/siguiente todos", texto: RESPALDO_LISTA });
  });

  it("sin turnos: el aviso de siempre, sin comando y sin pagarle a Haiku", async () => {
    const f = simular(() => haiku({ que: "siguiente", quien: "yo", rating: "" }));
    const { e, estado } = envFalso();
    for (let i = 0; i < PREGUNTAS_POR_HORA_USUARIO; i++) await estado.permitirPregunta(PERSONA);
    const r = await enviar(e, "maestro dame el siguiente");
    expect(r.comando).toBeUndefined();
    expect(r.texto).toMatch(/ en \d+ (hora|minuto)/);
    expect(conHerramienta(f)).toHaveLength(0);
  });

  const PREGUNTA = "maestro, ¿cuántos problemas debería hacer por día?";
  const casos: [string, () => Response | Promise<Response>, RegExp][] = [
    ["sin herramienta", () => haiku(), /sin herramienta/],
    ["entrada que no valida", () => haiku({ que: "borrar", quien: "yo", rating: "" }), /entrada inválida/],
    ["herramienta cortada por max_tokens", () => haiku({ que: "azar", quien: "yo", rating: "" }, "max_tokens"), /max_tokens/],
    ["error 500", () => new Response("caído", { status: 500 }), /^error/],
    ["429", () => new Response("{}", { status: 429, headers: { "retry-after": "5" } }), /^error/],
    ["red caída", () => Promise.reject(new TypeError("sin red")), /^error/],
  ];
  it.each(casos)("%s: sigue al RAG y la persona no lo nota", async (_n, respuesta, resultado) => {
    const f = simular(respuesta);
    const { e, guardadas } = envFalso();
    expect(await enviar(e, PREGUNTA)).toEqual({ texto: "Practica con calma." });
    expect(conHerramienta(f)).toHaveLength(1); // sin reintentos
    expect(guardadas).toHaveLength(1);
    expect(guardadas[0].registro).toMatchObject({ ruta: "rag", lista: { comando: null, resultado: expect.stringMatching(resultado) } });
  });

  it(`si Haiku no contesta en ${TIMEOUT_MS / 1000} s, sigue al RAG`, async () => {
    vi.spyOn(globalThis, "fetch").mockImplementation(async (_u, init) => {
      if (!JSON.parse(String(init?.body)).tools) return new Response("caído", { status: 503 });
      return new Promise((_ok, no) => init?.signal?.addEventListener("abort", () => no(new DOMException("abortado", "AbortError"))));
    });
    const { e } = envFalso();
    expect(await enviar(e, PREGUNTA)).toEqual({ texto: "Practica con calma." });
  }, 20_000); // sin el tope propio, el SDK esperaría 10 minutos

  it("sin cupo de Haiku o sin key: no llama y sigue al RAG", async () => {
    const f = simular(() => haiku({ que: "siguiente", quien: "yo", rating: "" }));
    const a = envFalso();
    for (let i = 0; i < TOPES_GROQ[MODELO_HAIKU].rpm; i++) await a.estado.reservar(MODELO_HAIKU, 1);
    expect(await enviar(a.e, PREGUNTA)).toEqual({ texto: "Practica con calma." });
    const b = envFalso();
    expect(await enviar({ ...b.e, ANTHROPIC_API_KEY: undefined }, PREGUNTA)).toEqual({ texto: "Practica con calma." });
    expect(conHerramienta(f)).toHaveLength(0);
  });

  it("lo que no parece de listas no gasta la llamada", async () => {
    const f = simular(() => haiku({ que: "siguiente", quien: "yo", rating: "" }));
    const { e } = envFalso();
    expect(await enviar(e, "maestro, ¿cómo entreno grafos?")).toEqual({ texto: "Practica con calma." });
    expect(conHerramienta(f)).toHaveLength(0);
  });
});

it("/ayuda muestra un ejemplo de listas que pasa el filtro", () => {
  for (const t of [AYUDA, AYUDA_GRUPO]) expect(t.split("\n").some((l) => /maestro, .*(azar|toca)/.test(l) && puedeSerLista(l, l))).toBe(true);
});

describe("un «sí» después de una pregunta del bot", () => {
  const OFERTA = { pregunta: "¿cómo entreno grafos?", respuesta: "Empieza con BFS. ¿Quieres un plan de una semana?" };
  const decir = (texto: string) =>
    new Response(JSON.stringify({ id: "m", type: "message", role: "assistant", model: MODELO_HAIKU, content: [{ type: "text", text: texto }], stop_reason: "end_turn", stop_sequence: null, usage: { input_tokens: 200, output_tokens: 40 } }), { headers: { "content-type": "application/json" } });
  /** El router de charla ve todo como «confirmacion». */
  const comoConfirmacion = (e: Env): Env =>
    ({ ...e, AI: { run: async () => ({ data: [[0]] }) }, VECTORIZE_CHARLA: { query: async () => ({ matches: [1, 2, 3].map((n) => ({ id: `confirmacion~${n}`, score: 0.9 })) }) }, VECTORIZE: { query: async () => ({ matches: [{ id: "x", score: 0.1 }] }) } }) as unknown as Env;

  it("sigue la conversación y recuerda lo nuevo", async () => {
    const f = vi.spyOn(globalThis, "fetch").mockImplementation(async () => decir("Día 1: BFS en papel."));
    const { e, estado, guardadas } = envFalso();
    await estado.recordar(`${PERSONA}:${PERSONA}`, OFERTA.pregunta, OFERTA.respuesta);
    expect(await enviar(comoConfirmacion(e), "maestro si")).toEqual({ texto: "Día 1: BFS en papel." });
    expect(JSON.parse(String(f.mock.calls[0][1]?.body)).messages.at(-2)).toMatchObject({ role: "assistant" });
    expect(guardadas[0].registro).toMatchObject({ ruta: "seguir", categoria: "confirmacion" });
    expect(await estado.ultimoIntercambio(`${PERSONA}:${PERSONA}`)).toEqual({ pregunta: OFERTA.pregunta, respuesta: "Día 1: BFS en papel." });
  });

  it("sin nada previo, o con los modelos caídos, contesta el banco como antes", async () => {
    const f = vi.spyOn(globalThis, "fetch").mockImplementation(async () => new Response("caído", { status: 500 }));
    const a = envFalso();
    expect((await enviar(comoConfirmacion(a.e), "maestro si")).texto).toBeTruthy();
    expect(f).not.toHaveBeenCalled();
    const b = envFalso();
    await b.estado.recordar(`${PERSONA}:${PERSONA}`, OFERTA.pregunta, OFERTA.respuesta);
    expect((await enviar(comoConfirmacion(b.e), "maestro si")).texto).toBeTruthy();
    expect(b.guardadas[0].registro).toMatchObject({ ruta: "banco" });
  });
});

describe("en el grupo ya no deja en visto un pedido claro", () => {
  const decir = (texto: string) =>
    Response.json({ id: "m", type: "message", role: "assistant", model: MODELO_HAIKU, content: [{ type: "text", text: texto }], stop_reason: "end_turn", stop_sequence: null, usage: { input_tokens: 200, output_tokens: 40 } });
  /** El RAG no encuentra nada; la charla sí contesta. */
  const simularSinInfo = () =>
    vi.spyOn(globalThis, "fetch").mockImplementation(async (_u, init) => decir(String(init?.body).includes("SIN_INFO") ? "SIN_INFO" : "¡Vamos, chicos!"));

  it("«anímales a los chicos» se contesta sin pasar por el RAG", async () => {
    const f = simularSinInfo();
    const { e, guardadas } = envFalso();
    expect(await enviar(e, "maestro mañana es navidad, animales a los chicos a entrenar", true)).toEqual({ texto: "¡Vamos, chicos!" });
    expect(f).toHaveBeenCalledOnce();
    expect(guardadas[0].registro).toMatchObject({ ruta: "charla-llm" });
  });
  it("una pregunta que el RAG no tiene se contesta como charla", async () => {
    simularSinInfo();
    const { e, guardadas } = envFalso();
    expect(await enviar(e, "maestro que es mas importante el amor o la programación competitiva?", true)).toEqual({ texto: "¡Vamos, chicos!" });
    expect(guardadas[0].registro).toMatchObject({ ruta: "charla-llm", derivado: "charla" });
  });
  it("sin pedido claro, silencio como siempre", async () => {
    const f = simularSinInfo();
    const { e } = envFalso();
    expect(await enviar(e, "maestro, no están jugando fornite quítale puntos a luis", true)).toEqual({});
    expect(f.mock.calls.filter((c) => !String(c[1]?.body).includes("SIN_INFO"))).toEqual([]); // no pasa a la charla
  });
});
