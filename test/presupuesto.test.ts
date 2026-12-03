import { env } from "cloudflare:test";
import { describe, expect, it } from "vitest";
import { MODELO_WORKERS_AI, NEURONS_DIA, NEURONS_HORA, PREGUNTAS_POR_HORA_USUARIO, TOPES_GROQ } from "../src/limites";

/** El mismo valor que DUENO_TELEGRAM_ID en vitest.config.ts. */
const DUENO_TELEGRAM_ID = 100000001;

const G = "openai/gpt-oss-120b";
const T = TOPES_GROQ[G];
const MIN = 60_000;
const HORA = 60 * MIN;
const T0 = Date.UTC(2026, 11, 1, 12, 0, 0); // 1-dic-2026 12:00 UTC

let n = 0;
const nuevo = () => env.ESTADO.get(env.ESTADO.idFromName(`prueba-${n++}`));

describe("presupuesto por modelo (Groq)", () => {
  it("tope de pedidos por minuto: 15 pasan, el 16 espera a que se libere el minuto", async () => {
    const e = nuevo();
    for (let i = 0; i < T.rpm; i++) expect((await e.reservar(G, 10, 0, T0 + i)).ok).toBe(true);
    const r = await e.reservar(G, 10, 0, T0 + 100);
    expect(r).toMatchObject({ ok: false, motivo: "tope por minuto" });
    if (!r.ok) expect(r.hastaMs).toBe(T0 + MIN);
    expect((await e.reservar(G, 10, 0, T0 + MIN + 1)).ok).toBe(true); // ya pasó el minuto
  });

  it("tope de tokens por minuto (4000)", async () => {
    const e = nuevo();
    expect((await e.reservar(G, 3_000, 0, T0)).ok).toBe(true);
    expect(await e.reservar(G, 1_500, 0, T0 + 1)).toMatchObject({ ok: false, motivo: "tope por minuto" });
    expect((await e.reservar(G, 1_000, 0, T0 + 2)).ok).toBe(true);
  });

  it("ajustar con el uso real libera lo que sobró de la estimación", async () => {
    const e = nuevo();
    const r = await e.reservar(G, 3_500, 0, T0);
    expect(r.ok).toBe(true);
    expect((await e.reservar(G, 3_000, 0, T0 + 1)).ok).toBe(false);
    if (r.ok) await e.ajustar(r.id, 800);
    expect((await e.reservar(G, 3_000, 0, T0 + 2)).ok).toBe(true);
  });

  it("cancelar elimina la reserva", async () => {
    const e = nuevo();
    const r = await e.reservar(G, 3_900, 0, T0);
    if (r.ok) await e.cancelar(r.id);
    expect((await e.reservar(G, 3_900, 0, T0 + 1)).ok).toBe(true);
  });

  it("tope por hora: 1/3 del día (166 pedidos), repartidos en minutos distintos", async () => {
    const e = nuevo();
    for (let i = 0; i < T.rph; i++) expect((await e.reservar(G, 10, 0, T0 + i * 20_000)).ok).toBe(true); // 3 por minuto
    expect(await e.reservar(G, 10, 0, T0 + T.rph * 20_000)).toMatchObject({ ok: false, motivo: "tope por hora" });
  });

  it("tope por día: tokens (100K) en ventana de 24 h", async () => {
    const e = nuevo();
    // 4 tandas de 24 000 tokens separadas por más de una hora (la ventana por hora es móvil) = 96 000;
    // la quinta tanda ya no cabe en las 24 h.
    const tanda = (h: number) => T0 + h * (HORA + 10 * MIN);
    for (let h = 0; h < 4; h++) for (let i = 0; i < 8; i++) expect((await e.reservar(G, 3_000, 0, tanda(h) + i * (MIN + 1_000))).ok).toBe(true);
    for (let i = 0; i < 1; i++) expect((await e.reservar(G, 3_000, 0, tanda(4) + i * (MIN + 1_000))).ok).toBe(true); // 99 000
    expect(await e.reservar(G, 3_000, 0, tanda(4) + MIN + 1_000)).toMatchObject({ ok: false, motivo: "tope por día" });
  });

  it("un 429 pausa el modelo hasta retry-after", async () => {
    const e = nuevo();
    await e.pausar(G, T0 + 30_000);
    expect(await e.reservar(G, 10, 0, T0 + 1)).toMatchObject({ ok: false, motivo: "429 de Groq", hastaMs: T0 + 30_000 });
    expect((await e.reservar(G, 10, 0, T0 + 30_001)).ok).toBe(true);
  });

  it("modelos distintos tienen cupos separados", async () => {
    const e = nuevo();
    for (let i = 0; i < T.rpm; i++) await e.reservar(G, 10, 0, T0 + i);
    expect((await e.reservar("openai/gpt-oss-20b", 10, 0, T0 + 100)).ok).toBe(true);
  });
});

describe("presupuesto de Workers AI (neurons)", () => {
  it("tope por hora (1/3 del día) y por día UTC (5000)", async () => {
    const e = nuevo();
    expect((await e.reservar(MODELO_WORKERS_AI, 0, NEURONS_HORA - 50, T0)).ok).toBe(true);
    expect(await e.reservar(MODELO_WORKERS_AI, 0, 100, T0 + 1)).toMatchObject({ ok: false, motivo: "neurons de la hora" });
    // 3 horas casi llenas = 3 × 1616 = 4848 neurons; en la cuarta ya no cabe el resto del día.
    for (let h = 1; h < 3; h++) expect((await e.reservar(MODELO_WORKERS_AI, 0, NEURONS_HORA - 50, T0 + h * (HORA + MIN))).ok).toBe(true);
    const r = await e.reservar(MODELO_WORKERS_AI, 0, NEURONS_DIA - 3 * (NEURONS_HORA - 50) + 1, T0 + 3 * (HORA + MIN));
    expect(r).toMatchObject({ ok: false, motivo: "neurons del día" });
    if (!r.ok) expect(r.hastaMs).toBe(Date.UTC(2026, 11, 2)); // reinicio 00:00 UTC
  });
});

describe("cupo por persona", () => {
  it("10 preguntas por hora; la 11 espera a que venza la más vieja", async () => {
    const e = nuevo();
    for (let i = 0; i < PREGUNTAS_POR_HORA_USUARIO; i++) expect((await e.permitirPregunta(42, null, T0 + i * MIN)).ok).toBe(true);
    const r = await e.permitirPregunta(42, null, T0 + 20 * MIN);
    expect(r).toMatchObject({ ok: false, hastaMs: T0 + HORA });
    expect((await e.permitirPregunta(43, null, T0 + 20 * MIN)).ok).toBe(true); // otra persona
    expect((await e.permitirPregunta(42, null, T0 + HORA + 1)).ok).toBe(true);
  });

  it("Pacha (dueño) no tiene tope por persona", async () => {
    const e = nuevo();
    for (let i = 0; i < PREGUNTAS_POR_HORA_USUARIO + 5; i++) expect((await e.permitirPregunta(DUENO_TELEGRAM_ID, null, T0 + i)).ok).toBe(true);
  });
});

import { LIMITE_PERSONA, SIN_CUPO, SIN_INFO } from "../src/mensajes";

describe("mensajes pregrabados", () => {
  it("hay 10 variantes de cada uno, cortas", () => {
    for (const xs of [LIMITE_PERSONA, SIN_CUPO, SIN_INFO]) expect(xs).toHaveLength(10);
    const textos = [...LIMITE_PERSONA.map((f) => f("en 1 hora, 5 minutos y 30 segundos")), ...SIN_CUPO.map((f) => f("en 1 hora, 5 minutos y 30 segundos")), ...SIN_INFO];
    for (const t of textos) expect(t.split(/\s+/).length).toBeLessThanOrEqual(24);
  });
});

describe("pregunta grande con el minuto vacío", () => {
  it("entra aunque la estimación pase el tope por minuto, pero no una segunda", async () => {
    const e = nuevo();
    expect((await e.reservar(G, 4_400, 0, T0)).ok).toBe(true); // 4400 > 4000, minuto vacío
    expect(await e.reservar(G, 500, 0, T0 + 1)).toMatchObject({ ok: false, motivo: "tope por minuto" });
    expect((await e.reservar(G, 9_000, 0, T0 + MIN + 1)).ok).toBe(false); // más del doble: nunca
  });
});

import { PREGUNTAS_POR_HORA_GRUPO } from "../src/limites";


describe("cupo por chat de grupo", () => {
  const GRUPO = -4000000001;
  it(`${PREGUNTAS_POR_HORA_GRUPO} preguntas por hora entre todos; la siguiente espera`, async () => {
    const e = nuevo();
    for (let i = 0; i < PREGUNTAS_POR_HORA_GRUPO; i++) expect((await e.permitirPregunta(1000 + i, GRUPO, T0 + i * 1000)).ok).toBe(true);
    expect(await e.permitirPregunta(2000, GRUPO, T0 + 60_000)).toMatchObject({ ok: false, motivo: "grupo", hastaMs: T0 + HORA });
    expect((await e.permitirPregunta(2000, null, T0 + 60_000)).ok).toBe(true); // en privado sí puede
    expect((await e.permitirPregunta(2000, GRUPO, T0 + HORA + 1)).ok).toBe(true);
  });

  it("Pacha también cuenta para el tope del grupo, aunque no tenga tope personal", async () => {
    const e = nuevo();
    for (let i = 0; i < PREGUNTAS_POR_HORA_GRUPO; i++) expect((await e.permitirPregunta(DUENO_TELEGRAM_ID, GRUPO, T0 + i)).ok).toBe(true);
    expect(await e.permitirPregunta(DUENO_TELEGRAM_ID, GRUPO, T0 + 100)).toMatchObject({ ok: false, motivo: "grupo" });
  });

  it("si la persona ya llegó a su tope, no gasta cupo del grupo", async () => {
    const e = nuevo();
    for (let i = 0; i < PREGUNTAS_POR_HORA_USUARIO; i++) await e.permitirPregunta(77, null, T0 + i);
    expect(await e.permitirPregunta(77, GRUPO, T0 + 100)).toMatchObject({ ok: false, motivo: "persona" });
    for (let i = 0; i < PREGUNTAS_POR_HORA_GRUPO; i++) expect((await e.permitirPregunta(500 + i, GRUPO, T0 + 200 + i)).ok).toBe(true);
  });
});
