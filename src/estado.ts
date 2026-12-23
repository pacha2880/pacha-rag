// Durable Object con SQLite: una sola instancia ("global") con estado fuerte y compartido.
// - dedupe de update_id (el hub reintenta si fallamos y no queremos responder dos veces)
// - fuentes de la última respuesta por chat (/fuentes)
// - presupuesto de llamadas: topes por modelo (minuto/hora/día), pausas por 429 y cupo por persona
import { DurableObject } from "cloudflare:workers";
import {
  CHARLA_POR_HORA_GRUPO,
  CHARLA_POR_HORA_USUARIO,
  NO_REPETIR,
  MODELO_WORKERS_AI,
  NEURONS_DIA,
  NEURONS_HORA,
  PREGUNTAS_POR_HORA_GRUPO,
  PREGUNTAS_POR_HORA_USUARIO,
  TOPES_GROQ,
} from "./limites";

const MIN = 60_000;
const HORA = 60 * MIN;
const DIA = 24 * HORA;

export type Reserva = { ok: true; id: number } | { ok: false; hastaMs: number; motivo: string };

export class Estado extends DurableObject {
  /** Telegram user id del dueño (secret DUENO_TELEGRAM_ID): no tiene cupo por persona. Sin el secret, nadie es dueño. */
  private readonly dueno: number | null;

  constructor(ctx: DurableObjectState, env: unknown) {
    super(ctx, env as never);
    const id = Number((env as { DUENO_TELEGRAM_ID?: string } | undefined)?.DUENO_TELEGRAM_ID);
    this.dueno = Number.isSafeInteger(id) && id > 0 ? id : null;
    const sql = ctx.storage.sql;
    sql.exec(`CREATE TABLE IF NOT EXISTS vistos (clave TEXT PRIMARY KEY, creado INTEGER NOT NULL)`);
    sql.exec(`CREATE TABLE IF NOT EXISTS ultimas_fuentes (chat_id INTEGER PRIMARY KEY, fuentes TEXT NOT NULL, creado INTEGER NOT NULL)`);
    // Una fila por llamada a un LLM: los tokens se reservan con una estimación y se ajustan con el uso real.
    sql.exec(`CREATE TABLE IF NOT EXISTS uso (
      id INTEGER PRIMARY KEY, modelo TEXT NOT NULL, ts INTEGER NOT NULL, tokens INTEGER NOT NULL, neurons REAL NOT NULL DEFAULT 0
    )`);
    sql.exec(`CREATE INDEX IF NOT EXISTS idx_uso ON uso(modelo, ts)`);
    sql.exec(`CREATE TABLE IF NOT EXISTS pausas (modelo TEXT PRIMARY KEY, hasta INTEGER NOT NULL)`);
    sql.exec(`CREATE TABLE IF NOT EXISTS preguntas (user_id INTEGER NOT NULL, ts INTEGER NOT NULL)`);
    sql.exec(`CREATE INDEX IF NOT EXISTS idx_preguntas ON preguntas(user_id, ts)`);
    sql.exec(`CREATE TABLE IF NOT EXISTS preguntas_grupo (chat_id INTEGER NOT NULL, ts INTEGER NOT NULL)`);
    sql.exec(`CREATE INDEX IF NOT EXISTS idx_preguntas_grupo ON preguntas_grupo(chat_id, ts)`);
    // Charla del banco: tope propio (no gasta Groq, solo evita spam) y últimas respuestas usadas para no repetir.
    sql.exec(`CREATE TABLE IF NOT EXISTS charla (user_id INTEGER, chat_id INTEGER NOT NULL, categoria TEXT NOT NULL, idx INTEGER NOT NULL, ts INTEGER NOT NULL)`);
    sql.exec(`CREATE INDEX IF NOT EXISTS idx_charla_chat ON charla(chat_id, categoria, ts)`);
    sql.exec(`CREATE INDEX IF NOT EXISTS idx_charla_user ON charla(user_id, ts)`);
    // Último intercambio con el RAG por persona y chat: para entender preguntas de seguimiento ("¿y eso cómo?").
    sql.exec(`CREATE TABLE IF NOT EXISTS memoria (clave TEXT PRIMARY KEY, pregunta TEXT NOT NULL, respuesta TEXT NOT NULL, ts INTEGER NOT NULL)`);
  }

  // ---------- memoria corta de conversación ----------

  async recordar(clave: string, pregunta: string, respuesta: string, ahora = Date.now()): Promise<void> {
    this.ctx.storage.sql.exec(`DELETE FROM memoria WHERE ts < ?`, ahora - DIA);
    this.ctx.storage.sql.exec(
      `INSERT INTO memoria (clave, pregunta, respuesta, ts) VALUES (?, ?, ?, ?)
       ON CONFLICT (clave) DO UPDATE SET pregunta = excluded.pregunta, respuesta = excluded.respuesta, ts = excluded.ts`,
      clave,
      pregunta.slice(0, 500),
      respuesta.slice(0, 1200),
      ahora,
    );
  }

  /** El último intercambio si fue hace menos de `vigenciaMs` (30 min por defecto). */
  async ultimoIntercambio(clave: string, vigenciaMs = 30 * MIN, ahora = Date.now()): Promise<{ pregunta: string; respuesta: string } | null> {
    const f = this.ctx.storage.sql.exec(`SELECT pregunta, respuesta, ts FROM memoria WHERE clave = ?`, clave).toArray()[0];
    if (!f || Number(f.ts) < ahora - vigenciaMs) return null;
    return { pregunta: String(f.pregunta), respuesta: String(f.respuesta) };
  }

  // ---------- charla del banco ----------

  /**
   * Turno de charla: revisa el tope (por persona y por grupo) y elige al azar una respuesta de `opciones`
   * que no sea ninguna de las últimas NO_REPETIR de esa categoría en este chat. Si el tope está lleno: null (silencio).
   */
  async turnoCharla(
    userId: number | null,
    chatId: number,
    grupo: boolean,
    categoria: string,
    opciones: number[],
    ahora = Date.now(),
  ): Promise<number | null> {
    const sql = this.ctx.storage.sql;
    sql.exec(`DELETE FROM charla WHERE ts < ?`, ahora - DIA);
    if (!opciones.length) return null;
    if (userId !== null && userId !== this.dueno) {
      const n = Number(sql.exec(`SELECT count(*) n FROM charla WHERE user_id = ? AND ts >= ?`, userId, ahora - HORA).one().n);
      if (n >= CHARLA_POR_HORA_USUARIO) return null;
    }
    if (grupo) {
      const n = Number(sql.exec(`SELECT count(*) n FROM charla WHERE chat_id = ? AND ts >= ?`, chatId, ahora - HORA).one().n);
      if (n >= CHARLA_POR_HORA_GRUPO) return null;
    }
    const recientes = new Set(
      sql
        .exec(`SELECT idx FROM charla WHERE chat_id = ? AND categoria = ? ORDER BY ts DESC LIMIT ?`, chatId, categoria, NO_REPETIR)
        .toArray()
        .map((r) => Number(r.idx)),
    );
    const libres = opciones.filter((i) => !recientes.has(i));
    const pool = libres.length ? libres : opciones;
    const idx = pool[Math.floor(Math.random() * pool.length)];
    sql.exec(`INSERT INTO charla (user_id, chat_id, categoria, idx, ts) VALUES (?, ?, ?, ?, ?)`, userId, chatId, categoria, idx, ahora);
    return idx;
  }

  // ---------- dedupe y /fuentes ----------

  /** true si es la primera vez que se ve esta clave (bot:update_id). */
  async marcarVisto(clave: string): Promise<boolean> {
    const ahora = Date.now();
    this.ctx.storage.sql.exec(`DELETE FROM vistos WHERE creado < ?`, ahora - 2 * DIA);
    const filas = this.ctx.storage.sql
      .exec(`INSERT INTO vistos (clave, creado) VALUES (?, ?) ON CONFLICT (clave) DO NOTHING RETURNING clave`, clave, ahora)
      .toArray();
    return filas.length > 0;
  }

  async guardarFuentes(chatId: number, fuentes: string[]): Promise<void> {
    this.ctx.storage.sql.exec(
      `INSERT INTO ultimas_fuentes (chat_id, fuentes, creado) VALUES (?, ?, ?)
       ON CONFLICT (chat_id) DO UPDATE SET fuentes = excluded.fuentes, creado = excluded.creado`,
      chatId,
      JSON.stringify(fuentes),
      Date.now(),
    );
  }

  async leerFuentes(chatId: number): Promise<string[] | null> {
    const fila = this.ctx.storage.sql.exec(`SELECT fuentes FROM ultimas_fuentes WHERE chat_id = ?`, chatId).toArray()[0];
    return fila ? (JSON.parse(String(fila.fuentes)) as string[]) : null;
  }

  // ---------- cupo por persona ----------

  /** El cupo que está lleno ahora, o null si puede preguntar. No registra nada. */
  private cupoLleno(userId: number | null, grupoChatId: number | null, ahora: number): { hastaMs: number; motivo: "persona" | "grupo" } | null {
    const sql = this.ctx.storage.sql;
    sql.exec(`DELETE FROM preguntas WHERE ts < ?`, ahora - HORA);
    sql.exec(`DELETE FROM preguntas_grupo WHERE ts < ?`, ahora - HORA);

    if (userId !== null && userId !== this.dueno) {
      const ts = sql.exec(`SELECT ts FROM preguntas WHERE user_id = ? ORDER BY ts`, userId).toArray().map((r) => Number(r.ts));
      if (ts.length >= PREGUNTAS_POR_HORA_USUARIO) {
        return { hastaMs: ts[ts.length - PREGUNTAS_POR_HORA_USUARIO] + HORA, motivo: "persona" };
      }
    }
    if (grupoChatId !== null) {
      const ts = sql.exec(`SELECT ts FROM preguntas_grupo WHERE chat_id = ? ORDER BY ts`, grupoChatId).toArray().map((r) => Number(r.ts));
      if (ts.length >= PREGUNTAS_POR_HORA_GRUPO) {
        return { hastaMs: ts[ts.length - PREGUNTAS_POR_HORA_GRUPO] + HORA, motivo: "grupo" };
      }
    }
    return null;
  }

  /** ¿Le queda cupo? Solo mira: para no pagar una llamada a quien igual va a recibir el aviso de límite. */
  async quedaTurno(userId: number | null, grupoChatId: number | null = null, ahora = Date.now()): Promise<boolean> {
    return !this.cupoLleno(userId, grupoChatId, ahora);
  }

  /**
   * Registra una pregunta si quedan cupos en la última hora: el de la persona (10, Pacha sin tope)
   * y, si viene de un grupo, el del grupo (15 entre todos). Si alguno está lleno no se registra nada.
   */
  async permitirPregunta(
    userId: number | null,
    grupoChatId: number | null = null,
    ahora = Date.now(),
  ): Promise<{ ok: true } | { ok: false; hastaMs: number; motivo: "persona" | "grupo" }> {
    const lleno = this.cupoLleno(userId, grupoChatId, ahora);
    if (lleno) return { ok: false, ...lleno };
    const sql = this.ctx.storage.sql;
    if (grupoChatId !== null) sql.exec(`INSERT INTO preguntas_grupo (chat_id, ts) VALUES (?, ?)`, grupoChatId, ahora);
    if (userId !== null && userId !== this.dueno) sql.exec(`INSERT INTO preguntas (user_id, ts) VALUES (?, ?)`, userId, ahora);
    return { ok: true };
  }

  // ---------- presupuesto por modelo ----------

  private suma(modelo: string, desde: number): { n: number; tokens: number; neurons: number; primero: number | null } {
    const r = this.ctx.storage.sql
      .exec(
        `SELECT count(*) n, coalesce(sum(tokens),0) t, coalesce(sum(neurons),0) ne, min(ts) p FROM uso WHERE modelo = ? AND ts >= ?`,
        modelo,
        desde,
      )
      .one();
    return { n: Number(r.n), tokens: Number(r.t), neurons: Number(r.ne), primero: r.p === null ? null : Number(r.p) };
  }

  /** Momento en que la ventana [ahora-ventana, ahora] deja de tener `exceso` unidades: aproximamos con la llamada más vieja. */
  private libera(modelo: string, ventana: number, ahora: number): number {
    const p = this.suma(modelo, ahora - ventana).primero;
    return (p ?? ahora) + ventana;
  }

  /**
   * Reserva una llamada. `tokens` = estimación de entrada + máximo de salida; `neurons` solo para Workers AI.
   * Devuelve el id para ajustar después, o hasta cuándo esperar.
   */
  async reservar(modelo: string, tokens: number, neurons = 0, ahora = Date.now()): Promise<Reserva> {
    const sql = this.ctx.storage.sql;
    sql.exec(`DELETE FROM uso WHERE ts < ?`, ahora - DIA - HORA);

    const pausa = sql.exec(`SELECT hasta FROM pausas WHERE modelo = ?`, modelo).toArray()[0];
    if (pausa && Number(pausa.hasta) > ahora) return { ok: false, hastaMs: Number(pausa.hasta), motivo: "429 de Groq" };

    if (modelo === MODELO_WORKERS_AI) {
      // Workers AI cuenta neurons por día UTC (reinicio 00:00 UTC) y repartimos por hora.
      const inicioDiaUtc = Math.floor(ahora / DIA) * DIA;
      const dia = this.suma(modelo, inicioDiaUtc).neurons;
      const hora = this.suma(modelo, ahora - HORA).neurons;
      if (dia + neurons > NEURONS_DIA) return { ok: false, hastaMs: inicioDiaUtc + DIA, motivo: "neurons del día" };
      if (hora + neurons > NEURONS_HORA) return { ok: false, hastaMs: this.libera(modelo, HORA, ahora), motivo: "neurons de la hora" };
    } else {
      const t = TOPES_GROQ[modelo];
      if (!t) return { ok: false, hastaMs: ahora, motivo: `modelo sin tope configurado: ${modelo}` };
      const ventanas: [number, number, number, string][] = [
        [MIN, t.rpm, t.tpm, "minuto"],
        [HORA, t.rph, t.tph, "hora"],
        [DIA, t.rpd, t.tpd, "día"],
      ];
      for (const [ventana, maxPedidos, maxTokens, nombre] of ventanas) {
        const s = this.suma(modelo, ahora - ventana);
        // Una pregunta completa (~3-4K tokens) es casi todo el tope por minuto (4K = 50 % de los 8K de Groq):
        // si el minuto está vacío, entra igual; sigue muy por debajo del límite real de Groq.
        const unicaDelMinuto = ventana === MIN && s.n === 0 && tokens <= 2 * maxTokens;
        if (s.n + 1 > maxPedidos || (s.tokens + tokens > maxTokens && !unicaDelMinuto)) {
          return { ok: false, hastaMs: this.libera(modelo, ventana, ahora), motivo: `tope por ${nombre}` };
        }
      }
    }
    const id = sql
      .exec(`INSERT INTO uso (modelo, ts, tokens, neurons) VALUES (?, ?, ?, ?) RETURNING id`, modelo, ahora, tokens, neurons)
      .one().id;
    return { ok: true, id: Number(id) };
  }

  /** Reemplaza la estimación por el uso real que reportó el proveedor. */
  async ajustar(id: number, tokens: number, neurons = 0): Promise<void> {
    this.ctx.storage.sql.exec(`UPDATE uso SET tokens = ?, neurons = ? WHERE id = ?`, tokens, neurons, id);
  }

  /** La llamada no se hizo o el proveedor la rechazó sin cobrarla: se libera la reserva. */
  async cancelar(id: number): Promise<void> {
    this.ctx.storage.sql.exec(`DELETE FROM uso WHERE id = ?`, id);
  }

  /** Groq respondió 429: no usar este modelo hasta `hastaMs`. */
  async pausar(modelo: string, hastaMs: number): Promise<void> {
    this.ctx.storage.sql.exec(
      `INSERT INTO pausas (modelo, hasta) VALUES (?, ?) ON CONFLICT (modelo) DO UPDATE SET hasta = max(hasta, excluded.hasta)`,
      modelo,
      hastaMs,
    );
  }

  /** Resumen técnico (endpoint /admin/cupo). */
  async cupo(ahora = Date.now()) {
    const out: Record<string, unknown> = {};
    for (const [modelo, t] of Object.entries(TOPES_GROQ)) {
      const m = this.suma(modelo, ahora - MIN);
      const h = this.suma(modelo, ahora - HORA);
      const d = this.suma(modelo, ahora - DIA);
      out[modelo] = {
        minuto: `${m.n}/${t.rpm} pedidos, ${m.tokens}/${t.tpm} tokens`,
        hora: `${h.n}/${t.rph} pedidos, ${h.tokens}/${t.tph} tokens`,
        dia: `${d.n}/${t.rpd} pedidos, ${d.tokens}/${t.tpd} tokens`,
      };
    }
    const inicioDiaUtc = Math.floor(ahora / DIA) * DIA;
    out[MODELO_WORKERS_AI] = {
      hora: `${this.suma(MODELO_WORKERS_AI, ahora - HORA).neurons.toFixed(0)}/${NEURONS_HORA} neurons`,
      dia: `${this.suma(MODELO_WORKERS_AI, inicioDiaUtc).neurons.toFixed(0)}/${NEURONS_DIA} neurons (día UTC)`,
    };
    const pausas = this.ctx.storage.sql.exec(`SELECT modelo, hasta FROM pausas WHERE hasta > ?`, ahora).toArray();
    if (pausas.length) out.pausas = pausas.map((p) => `${p.modelo} hasta ${new Date(Number(p.hasta)).toISOString()}`);
    return out;
  }
}
