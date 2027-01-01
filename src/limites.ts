// Todos los topes en un solo lugar. Usamos la MITAD del cupo gratis de cada proveedor
// (límites oficiales verificados el 29-nov-2026; ver docs/PLAN.md).

export type Tope = {
  rpm: number; // pedidos por minuto
  tpm: number; // tokens por minuto
  rph: number; // pedidos por hora (1/3 del día, para repartir)
  tph: number; // tokens por hora
  rpd: number; // pedidos por día (ventana móvil de 24 h, como Groq)
  tpd: number; // tokens por día
};

// Groq free: 30 RPM · 1K RPD · 8K TPM · 200K TPD por modelo → la mitad, y por hora 1/3 del día
// (decisión de Pacha, 30-nov: ~10 preguntas/hora por modelo en vez de ~7).
const GROQ_50: Tope = { rpm: 15, tpm: 4_000, rph: 166, tph: 33_333, rpd: 500, tpd: 100_000 };

// Claude Haiku 5.5 (Anthropic, pago por uso: $0,10 / $0,50 por millón de tokens de entrada / salida).
// Con los mismos topes que Groq: como mucho 100K tokens/día ≈ $0,03/día (ver docs/PLAN-haiku.md).
export const MODELO_HAIKU = "claude-haiku-5-5";

/** Topes por modelo (nombre histórico: también rige para Haiku). */
export const TOPES_GROQ: Record<string, Tope> = {
  "openai/gpt-oss-120b": GROQ_50,
  "openai/gpt-oss-20b": GROQ_50,
  // Mismos topes por hora y por día que Groq (el gasto máximo no cambia); el de minuto es más alto para que
  // entren varias preguntas seguidas (con 4K por minuto solo entraba una respuesta del RAG por minuto).
  [MODELO_HAIKU]: { ...GROQ_50, rpm: 30, tpm: 20_000 },
};

// Workers AI free: 10 000 neurons/día (reinicio 00:00 UTC) → la mitad, y por hora 1/3 de eso.
export const MODELO_WORKERS_AI = "@cf/openai/gpt-oss-120b";
export const NEURONS_DIA = 5_000;
export const NEURONS_HORA = 1_666;
// Precio de @cf/openai/gpt-oss-120b en neurons por token.
export const NEURONS_POR_TOKEN_IN = 31_818 / 1e6;
export const NEURONS_POR_TOKEN_OUT = 68_182 / 1e6;

/** Cadena de respaldo para responder. La reescritura de consultas usa solo el 20b. */
// Medición del 16-dic (juez a ciegas, fuentes congeladas): Haiku sin razonar le gana al 120b 25-4 y a la charla del 20b 7-1.
export const CADENA = [MODELO_HAIKU, "openai/gpt-oss-120b", "openai/gpt-oss-20b", MODELO_WORKERS_AI] as const;
export const MODELO_REESCRITURA = "openai/gpt-oss-20b";
/** Charla abierta (cuando el banco no alcanza): Haiku y, si no hay cupo, el 20b. */
export const MODELOS_CHARLA: readonly string[] = [MODELO_HAIKU, MODELO_REESCRITURA];

export const MAX_TOKENS_RESPUESTA = 450; // Groq y Workers AI: respuesta corta + razonamiento corto
// Haiku: margen para no pagar una respuesta y botarla (1-ene: con 450 se cortaban 4 de 18; la más larga usó 534).
export const MAX_TOKENS_RESPUESTA_HAIKU = 600;
export const MAX_TOKENS_REESCRITURA = 300;

// Cupo por persona.
export const PREGUNTAS_POR_HORA_USUARIO = 10;
// Cupo por chat de grupo (todos sus miembros juntos, incluido Pacha): ~1/2 de lo que aguanta el bot por hora,
// para que un grupo no deje sin cupo a los privados.
export const PREGUNTAS_POR_HORA_GRUPO = 15;
// El dueño (sin cupo por persona) es el secret DUENO_TELEGRAM_ID: lo lee el Durable Object Estado.

// Charla del banco (saludos, chistes…): no gasta Groq; el tope solo evita spam. Lleno → silencio.
export const CHARLA_POR_HORA_USUARIO = 30;
export const CHARLA_POR_HORA_GRUPO = 60;
export const NO_REPETIR = 3; // no repetir ninguna de las últimas 3 respuestas de una categoría en un chat
// Llamada especial de charla (cuando la reescritura dice "charla"): 20b, sin fuentes, corta.
export const MAX_TOKENS_CHARLA = 220;

/** Estimación previa de tokens de entrada: ~3.8 caracteres por token (medido en el registro: 3.5 a 4.2). */
export const estimarTokens = (texto: string) => Math.ceil(texto.length / 3.8);
