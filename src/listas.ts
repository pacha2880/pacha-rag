// Pedidos sobre las listas de problemas («maestro, dame el siguiente»): Haiku solo elige la herramienta y sus
// parámetros. Los datos los tiene pacha-coach: aquí el pedido se vuelve un comando que el hub le reenvía.
import Anthropic from "@anthropic-ai/sdk";
import type { Env } from "./index";
import { reglaFija } from "./charla/disparo";
import { MODELO_HAIKU, estimarTokens } from "./limites";

/** Lo que ve la persona si pacha-coach no contesta el comando. */
export const RESPALDO_LISTA = "No encontré tu lista. Si entrenas con Pacha, escríbeme /start por privado.";

// Filtro barato para no llamar a Haiku en cada mensaje. Puede dejar pasar de más (Haiku decide), pero cada
// mensaje de más paga una llamada: de los de evaluación que el bot responde pasa el 9 % (scripts/evaluar-listas.mjs).
export const PARECE_LISTA = new RegExp(
  String.raw`(?<![\p{L}\p{N}])(?:` +
    [
      "problemas?|ejercicios?|listas?|siguientes?|pr[oó]xim[oa]s?|faltan?|quedan?|pendientes?|avances?|progreso|racha|ranking",
      "azar|random|aleatori[oa]|toca|resolvi[oó]|resuelto",
      "(?:c[oó]mo|qui[eé]n|en qu[eé]) (?:va|van|voy|vamos|andan?|ando)",
      "(?:qu?|qu[eé]) (?:hago|hacemos|resuelvo|resolvemos|hay|tengo)(?: para)? (?:hoy|ahora)",
      "(?:qu?|qu[eé]) (?:me |nos |le |les )?sigue",
      "(?:tienen?|tengo|tenemos) (?:qu?|que) (?:hacer|resolver)",
      "cu[aá]nt[oa]s? (?:llev[oa]n?|llevamos|hizo|hice|va|van|voy)",
      // «dame uno», «pásame otro», «tírame uno de 1700»: sin decir «problema».
      "(?:da|d[aá]|pasa|p[aá]sa|tira|t[ií]ra|manda|m[aá]nda|pon|suelta|su[eé]lta)(?:me|nos) (?:un[oa]?|otr[oa])",
      String.raw`un[oa]?(?: de)? \d{3,4}`,
      "algo (?:pa|para|q|que) (?:resolver|hacer|practicar)",
      "cualquiera",
    ].join("|") +
    String.raw`)(?![\p{L}\p{N}])`,
  "iu",
);

// «¿Cuántos problemas me faltan para ser experto?» pide consejo, no su lista, y Haiku lo confunde casi siempre.
const META =
  /(?<![\p{L}])(?:pa|para)\s+(?:(?:ser|clasificar|subir|llegar(?!\s+al\s+d[ií]a))|(?:ir\s+a\s+)?la\s+(?:icpc|sansi))(?![\p{L}])/iu;

/**
 * ¿Vale la pena preguntarle a Haiku? Lo que ya decide una regla fija («dame el código del 1850C») no pasa.
 * «Ejercicio» no cuenta para esa regla: «dame un ejercicio al azar» pide de la lista, no que se lo resuelvan.
 */
export const puedeSerLista = (completo: string, texto: string) =>
  PARECE_LISTA.test(texto) && !META.test(texto) && !reglaFija(completo.replace(/ejercicio/giu, "problema"));

export const HERRAMIENTA: Anthropic.Tool = {
  name: "consultar_lista",
  description:
    "Consulta la lista personal de problemas de Codeforces que el coach le asignó a cada alumno. " +
    "Úsala solo si piden un dato de esas listas: el siguiente problema, uno al azar, cuántos faltan, cómo va alguien o el ranking del grupo. " +
    "No la uses para consejos de entrenamiento (cuántos problemas hacer, qué tipo conviene) ni para resolver o explicar un problema. " +
    "Tampoco si recién empieza y pregunta por dónde o con qué problema empezar, si terminó un curso o un tema y pregunta " +
    "qué sigue, ni si cuenta cuánto entrena o cómo se siente y pregunta si va bien.",
  strict: true,
  input_schema: {
    type: "object",
    properties: {
      que: {
        type: "string",
        enum: ["siguiente", "azar", "progreso"],
        description:
          "siguiente: CUÁL problema toca o falta ahora («¿qué problema le falta a…?», «¿qué hago hoy?»), y también «dame un problema» o «un problema para Ana», sin más detalles; " +
          "azar: solo si dice al azar, random, cualquiera o sortea, o si pide un rating; progreso: CUÁNTOS lleva o le faltan, cómo va",
      },
      quien: {
        type: "string",
        description:
          "'yo' si habla de sí mismo o no dice de quién; 'todos' si habla del grupo o de cada uno; si no, el nombre tal como lo escribió",
      },
      rating: { type: "string", description: "Solo para azar: el rating pedido, por ejemplo 1700. Vacío si no lo dice." },
    },
    required: ["que", "quien", "rating"],
    additionalProperties: false,
  },
};

// Sin esto, cuando no usa la herramienta Haiku redacta una respuesta que nadie lee (y la persona la espera).
const SISTEMA = "Decide si el mensaje de un alumno pide un dato de las listas de problemas. Si no lo pide, responde solo: no";

/** La petición exacta a Haiku. scripts/evaluar-listas.mjs usa esta misma, para medir lo que corre en producción. */
export const peticion = (texto: string): Anthropic.MessageCreateParamsNonStreaming => ({
  model: MODELO_HAIKU,
  max_tokens: 300, // lo más largo que se midió fueron 172: cortada, la herramienta no sirve
  system: SISTEMA,
  messages: [{ role: "user", content: texto }],
  tools: [HERRAMIENTA],
  tool_choice: { type: "auto", disable_parallel_tool_use: true }, // un mensaje, un comando
  thinking: { type: "disabled" },
  output_config: { effort: "low" },
});

const sinTildes = (t: string) => t.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const YO = /^(?:a )?(?:yo|mi|me|yo mismo|mi mismo|yo misma|mi misma)$/;
const TODOS = /^(?:a |de )?(?:tod[oa]s|cada (?:un[oa]|alumno|persona|quien)|(?:todo )?(?:el )?(?:grupo|equipo)|nosotros)$/;

const MAX_NOMBRE = 40; // el hub acepta comandos de hasta 100 caracteres

/** El argumento «quién»: "" (quien escribe), "todos" o un nombre. Es texto libre del modelo: solo pasan letras, espacios, - y '. */
export function limpiarQuien(quien: string): string {
  const x = quien
    .normalize("NFC")
    .replace(/[^\p{L}\s'’-]/gu, " ")
    .replace(/’/g, "'")
    .replace(/\s+/g, " ")
    .trim();
  const plano = sinTildes(x);
  if (!/\p{L}/u.test(x) || YO.test(plano)) return "";
  if (TODOS.test(plano)) return "todos";
  // Si no cabe, se corta entre palabras: medio apellido no le sirve a pacha-coach para encontrar a la persona.
  if (x.length <= MAX_NOMBRE) return x;
  const corte = x.lastIndexOf(" ", MAX_NOMBRE);
  return x.slice(0, corte > 0 ? corte : MAX_NOMBRE);
}

/** Entrada de la herramienta → comando de pacha-coach. null si la entrada no tiene la forma esperada. */
export function armarComando(entrada: unknown): string | null {
  if (typeof entrada !== "object" || entrada === null) return null;
  const { que, quien, rating } = entrada as Record<string, unknown>;
  if (que !== "siguiente" && que !== "azar" && que !== "progreso") return null;
  if (typeof quien !== "string" || typeof rating !== "string") return null;
  const conRating = que === "azar" && /^\d{3,4}$/.test(rating.trim()) ? rating.trim() : "";
  return [`/${que}`, limpiarQuien(quien), conRating].filter(Boolean).join(" ");
}

/** Solo vale si terminó en tool_use: con otro stop_reason la entrada puede venir cortada. */
export function comandoDe(r: Pick<Anthropic.Message, "stop_reason" | "content">): string | null {
  if (r.stop_reason !== "tool_use") return null;
  for (const b of r.content) if (b.type === "tool_use" && b.name === HERRAMIENTA.name) return armarComando(b.input);
  return null;
}

/** Lo que tarda como mucho un mensaje normal por culpa de esta llamada. */
export const TIMEOUT_MS = 4_000;
const TOKENS_FIJOS = 450; // instrucciones que la API agrega cuando hay herramientas (medido; no están en el texto de la petición)

export type PedidoLista = { comando: string | null; resultado: string; ms: number; tokens_in: number | null; tokens_out: number | null };

/**
 * Pregunta a Haiku si el mensaje es un pedido de lista. Nunca lanza: sin key, sin cupo, con error o con timeout
 * devuelve `comando: null` y el mensaje sigue el camino de siempre.
 */
export async function pedirLista(env: Env, texto: string): Promise<PedidoLista> {
  const inicio = Date.now();
  const fin = (resultado: string, comando: string | null = null, uso?: Anthropic.Usage): PedidoLista => ({
    comando, resultado, ms: Date.now() - inicio, tokens_in: uso?.input_tokens ?? null, tokens_out: uso?.output_tokens ?? null,
  });
  if (!env.ANTHROPIC_API_KEY) return fin("sin key");
  try {
    const estado = env.ESTADO.get(env.ESTADO.idFromName("global"));
    const p = peticion(texto);
    const entrada = estimarTokens(SISTEMA + JSON.stringify(HERRAMIENTA) + texto) + TOKENS_FIJOS;
    const reserva = await estado.reservar(MODELO_HAIKU, entrada + p.max_tokens);
    if (!reserva.ok) return fin(`sin cupo (${reserva.motivo})`);
    try {
      const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY, maxRetries: 0, timeout: TIMEOUT_MS });
      const r = await client.messages.create(p);
      await estado.ajustar(reserva.id, r.usage.input_tokens + r.usage.output_tokens);
      const comando = comandoDe(r);
      return fin(comando ? "ok" : r.stop_reason === "tool_use" ? "entrada inválida" : `sin herramienta (${r.stop_reason})`, comando, r.usage);
    } catch (e) {
      // Igual que en llm.ts: un 4xx no se cobró y se libera; con timeout o 5xx queda la estimación.
      if (e instanceof Anthropic.APIError && typeof e.status === "number" && e.status < 500) await estado.cancelar(reserva.id);
      if (e instanceof Anthropic.RateLimitError) {
        const ra = Number(e.headers?.get?.("retry-after"));
        await estado.pausar(MODELO_HAIKU, Date.now() + (Number.isFinite(ra) && ra > 0 ? ra : 60) * 1000);
      }
      throw e;
    }
  } catch (e) {
    return fin(`error: ${e instanceof Error ? e.message : String(e)}`);
  }
}
