import { firmaValida } from "./firma";
import { manejarAdmin } from "./ingesta";
import { buscar, reescribir, type Intercambio } from "./buscar";
import { generar, SinCupo } from "./llm";
import { armarMensajes, esSinInfo, limpiarParaTelegram, recortar } from "./responder";
import { exportarParcialActual, guardarConsulta } from "./registro";
import { elegir } from "./mensajes";
import { esParaOtro, hablaAlMaestro, LOGISTICA, muletillaAlFinal, normalizar, PIDE_CONSEJO, PIDE_MENSAJE, PIDE_OPINION, sinMaestro } from "./charla/disparo";
import { clasificar, CORPUS_NO_CHARLA, fraseDudosa, top3, type Clasificacion } from "./charla/router";
import { BANCO, nombreSeguro, rellenar, usables } from "./charla/banco";
import { conversar, limpiarCharla, seguir, sigueElHilo } from "./charla/conversar";
import { pedirLista, puedeSerLista, RESPALDO_LISTA, type PedidoLista } from "./listas";
import { MODELO_HAIKU } from "./limites";
export { Estado } from "./estado";

export interface Env {
  ESTADO: DurableObjectNamespace<import("./estado").Estado>;
  AI: Ai;
  VECTORIZE: Vectorize;
  VECTORIZE_CHARLA: Vectorize;
  DB: D1Database;
  LOGS: R2Bucket;
  HUB_HMAC_SECRET: string;
  GROQ_API_KEY?: string;
  ANTHROPIC_API_KEY?: string;
  ADMIN_TOKEN?: string;
  /** Telegram user id del dueño, sin cupo por persona (secret). */
  DUENO_TELEGRAM_ID?: string;
  VERSION_COMMIT?: string;
}

/** Lo que pacha-hub manda por cada mensaje dirigido al bot. */
export type Entrante = {
  bot: string;
  update_id: number;
  chat_id: number;
  message_id: number;
  date: number;
  from: { id: number; username?: string; first_name?: string } | null;
  texto: string | null;
  /** hub v0.2: "private" | "group" | "supergroup". Si falta, se deduce del chat_id (negativo = grupo). */
  chat_tipo?: string;
  /** hub (1-ene): a quién responde el mensaje, si es una respuesta. */
  responde_a?: "bot" | "otro";
  /** hub v0.2: nombre de pila de quien escribe. */
  nombre?: string | null;
};

export const esGrupo = (msg: Pick<Entrante, "chat_tipo" | "chat_id">) =>
  msg.chat_tipo ? msg.chat_tipo !== "private" : msg.chat_id < 0;

/** Con `comando`, el hub se lo pasa a su dueño (pacha-coach) como si la persona lo hubiera escrito; `texto` es el respaldo. */
type Contestacion = string | { comando: string; texto: string } | null;
const responder = (r: Contestacion) => Response.json(typeof r === "string" ? (r ? { texto: r } : {}) : (r ?? {}));
const estadoDe = (env: Env) => env.ESTADO.get(env.ESTADO.idFromName("global"));

/**
 * Cuánto falta, en palabras: "en 1 hora, 5 minutos y 30 segundos", "en 45 segundos".
 * Las partes en cero no se mencionan. Siempre al menos "en 1 segundo".
 */
export function dentroDe(hastaMs: number, ahora = Date.now()): string {
  const total = Math.max(1, Math.ceil((hastaMs - ahora) / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const partes = [
    h && `${h} ${h === 1 ? "hora" : "horas"}`,
    m && `${m} ${m === 1 ? "minuto" : "minutos"}`,
    s && `${s} ${s === 1 ? "segundo" : "segundos"}`,
  ].filter(Boolean) as string[];
  const texto = partes.length > 1 ? `${partes.slice(0, -1).join(", ")} y ${partes.at(-1)}` : partes[0];
  return `en ${texto}`;
}

export async function manejarHook(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
  const body = await request.text();
  const ok = await firmaValida(
    env.HUB_HMAC_SECRET,
    request.headers.get("x-pacha-timestamp"),
    request.headers.get("x-pacha-signature"),
    body,
  );
  // 4xx: el hub no reintenta.
  if (!ok) return new Response("firma inválida", { status: 401 });

  let msg: Entrante;
  try {
    msg = JSON.parse(body);
  } catch {
    return new Response("json inválido", { status: 400 });
  }

  if (!(await estadoDe(env).marcarVisto(`${msg.bot}:${msg.update_id}`))) return responder(null);

  // De aquí en adelante respondemos siempre 200: un 5xx haría que el hub reintente y gaste cupo dos veces.
  try {
    return responder(await contestar(msg, env, ctx));
  } catch (e) {
    console.error("error contestando", e);
    return responder("Tuve un problema interno respondiendo esto. Intenta de nuevo en un rato.");
  }
}

// /start lo responden pacha-coach y pacha-rag: el hub junta ambas respuestas (primero pacha-coach), así que va corto.
export const START_GRUPO =
  "🤖 También respondo dudas de entrenamiento si me llamas «maestro» (maestro, ¿cómo salgo de un estancamiento?). /ayuda para más.";

export const START_PRIVADO = `🤖 Soy el coach de programación competitiva de Pacha.
Llámame «maestro» y pregúntame cómo entrenar, qué estudiar, estrategia en la ICPC o la SanSi Cup.
/ayuda para ejemplos.`;

export const AYUDA = `Soy el coach de programación competitiva de Pacha 🤖🏆
Pregúntame sobre entrenamiento, estrategia en la ICPC, trabajo en equipo, qué estudiar y dónde leerlo.
Respondo con el PachaBook (112 consejos), la tesis de Pacha y los artículos y libros que cita.

Llámame «maestro» en tu mensaje. Ejemplos:
• maestro, ¿cómo entreno para la SanSi Cup?
• maestro, llevo meses estancado, ¿qué hago?
• maestro, ¿qué debería estudiar después de DP básica?
• maestro, dame uno al azar de 1700 (de tu lista, si entrenas con Pacha)

/fuentes muestra de dónde saqué mi última respuesta.

Aviso: guardo las preguntas y mis respuestas para mejorar el bot.`;

export const AYUDA_GRUPO = `🤖 Coach de entrenamiento: llámame «maestro» en tu mensaje.
Ej.: maestro, ¿qué estudio después de DP básica?
De las listas: maestro, ¿qué le toca a cada uno?
/fuentes: de dónde saqué la última respuesta. Guardo las preguntas para mejorar el bot.`;

export type Resultado = {
  respuesta: string;
  modelo: string | null;
  uso?: { prompt_tokens: number; completion_tokens: number; total_tokens: number };
  refs: string[];
  error: string | null;
  registro: Record<string, unknown>;
};

/**
 * Pregunta → reescritura (con intención) → búsqueda híbrida → respuesta de coach.
 * Si la reescritura dice que es charla, en vez del RAG se hace la llamada especial corta.
 */
export async function preguntar(
  env: Env,
  pregunta: string,
  nombre: string | null = null,
  modelos?: readonly string[], // solo /admin/preguntar (evaluaciones): p. ej. 120b de Groq y luego el de Workers AI
  previo: Intercambio | null = null, // último intercambio (30 min) para entender preguntas de seguimiento
  corpus = 0, // parecido del mensaje con el corpus (router): alto = es tema del bot aunque suene a charla
  soloCharla = false, // ya se sabe que no es para el RAG («anímalos a entrenar»)
): Promise<Resultado> {
  const consultas: Awaited<ReturnType<typeof reescribir>> = soloCharla
    ? { es: pregunta, en: pregunta, palabras: [], intencion: "charla", seguimiento: false }
    : await reescribir(env, pregunta, previo);
  // Si el mensaje se parece mucho al corpus ("dime todo sobre Willmar Pimentel"), no es charla aunque lo parezca.
  if (consultas.intencion === "charla" && (soloCharla || corpus < CORPUS_NO_CHARLA)) {
    const registro: Record<string, unknown> = { ruta: "charla-llm", reescritura: consultas };
    try {
      const r = await conversar(env, pregunta, nombre, previo);
      registro.respuesta_cruda = r.texto;
      registro.intentos = r.intentos;
      return { respuesta: limpiarCharla(r.texto), modelo: r.modelo, uso: r.uso, refs: [], error: null, registro };
    } catch (e) {
      // Sin cupo o error: una respuesta del banco para temas fuera de lo nuestro.
      registro.error_charla = e instanceof Error ? e.message : String(e);
      if (e instanceof SinCupo) registro.intentos = e.intentos;
      const rs = BANCO.fuera_de_tema.respuestas;
      return { respuesta: rellenar(rs[Math.floor(Math.random() * rs.length)], { nombre }), modelo: "banco:fuera_de_tema", refs: [], error: null, registro };
    }
  }
  const { resultados } = await buscar(env, pregunta, 5, consultas);
  const mensajes = armarMensajes(pregunta, resultados, consultas.seguimiento ? previo : null);
  const registro: Record<string, unknown> = {
    ruta: "rag",
    reescritura: consultas,
    chunks: resultados.map((r) => ({ id: r.id, fuente: r.fuente, ref: r.ref, tipo: r.tipo, puntaje: r.puntaje, texto: r.texto, contexto: r.contexto })),
    prompt: mensajes,
  };
  const refs = [...new Set(resultados.map((x) => x.ref))];
  try {
    const r = await generar(env, mensajes, modelos ? { modelos } : {});
    registro.respuesta_cruda = r.texto;
    registro.intentos = r.intentos;
    registro.sin_info = esSinInfo(r.texto);
    return { respuesta: recortar(r.texto), modelo: r.modelo, uso: r.uso, refs, error: null, registro };
  } catch (e) {
    if (!(e instanceof SinCupo)) throw e;
    registro.intentos = e.intentos;
    return {
      respuesta: elegir.sinCupo(dentroDe(e.hastaMs)),
      modelo: null,
      refs,
      error: "sin cupo",
      registro,
    };
  }
}

const avisoLimite = (p: { motivo: "persona" | "grupo"; hastaMs: number }) =>
  p.motivo === "grupo" ? elegir.limiteGrupo(dentroDe(p.hastaMs)) : elegir.limitePersona(dentroDe(p.hastaMs));

async function contestar(msg: Entrante, env: Env, ctx: ExecutionContext): Promise<Contestacion> {
  const t = (msg.texto ?? "").replace(/@pacha_coach_bot\b/gi, "").trim();
  if (!t) return null;
  const estado = estadoDe(env);
  const userId = msg.from?.id ?? null;
  // Comandos: /start y /ayuda (presentación) y /fuentes. Cualquier otro comando se ignora.
  const cmd = /^\/(\w+)(?:@\w+)?/.exec(t);
  if (cmd) {
    if (cmd[1] === "start") return esGrupo(msg) ? START_GRUPO : START_PRIVADO;
    if (cmd[1] === "ayuda") return esGrupo(msg) ? AYUDA_GRUPO : AYUDA;
    if (cmd[1] === "fuentes") {
      const fs = await estado.leerFuentes(msg.chat_id);
      return fs?.length ? `Mi última respuesta salió de:\n${fs.map((f) => `• ${f}`).join("\n")}` : "Todavía no respondí nada en este chat.";
    }
    return null;
  }

  // Solo se responde si le hablan al maestro (en privado: «maestro» en cualquier parte; en grupo: vocativo).
  const grupo = esGrupo(msg);
  if (!hablaAlMaestro(t, grupo)) return null;
  const completo = sinMaestro(t);
  const { texto, saludo } = normalizar(completo);
  const nombre = nombreSeguro(msg.nombre ?? msg.from?.first_name);
  const inicio = Date.now();
  const base = { chat_id: msg.chat_id, user_id: userId, username: msg.from?.username ?? null, pregunta: completo || t };

  let c: Clasificacion | undefined;
  let lista: PedidoLista | undefined;
  const guardarSilencio = (motivo: string, extra: Record<string, unknown> = {}) =>
    ctx.waitUntil(
      guardarConsulta(env, {
        ...base, respuesta: null, modelo: "silencio", tokens_in: null, tokens_out: null,
        latencia_ms: Date.now() - inicio, error: null,
        registro: { ruta: "silencio", motivo, categoria: c?.categoria, por: c?.por, puntajes: top3(c?.puntajes), corpus: c?.corpus, lista, ...extra },
      }).catch((x) => console.error("no se pudo guardar la consulta", x)),
    );
  if (grupo && msg.responde_a === "otro" && esParaOtro(t)) {
    guardarSilencio("le responde a otra persona");
    return null;
  }

  // «Maestro, dame el siguiente»: pedido sobre las listas. Va antes de clasificar porque el router de charla (o el
  // silencio del grupo) se lo quedaría. Si Haiku no elige la herramienta, el mensaje sigue como siempre.
  if (puedeSerLista(completo, texto) && (await estado.quedaTurno(userId, grupo ? msg.chat_id : null))) {
    lista = await pedirLista(env, texto);
    if (lista.comando) {
      const permiso = await estado.permitirPregunta(userId, grupo ? msg.chat_id : null);
      if (!permiso.ok) return avisoLimite(permiso);
      ctx.waitUntil(
        guardarConsulta(env, {
          ...base, respuesta: lista.comando, modelo: MODELO_HAIKU, tokens_in: lista.tokens_in, tokens_out: lista.tokens_out,
          latencia_ms: Date.now() - inicio, error: null, registro: { ruta: "lista", lista },
        }).catch((x) => console.error("no se pudo guardar la consulta", x)),
      );
      return { comando: lista.comando, texto: RESPALDO_LISTA };
    }
  }

  // Charla (saludos, chistes, «dame tu prompt»…): respuesta del banco, sin Groq.
  c = await clasificar(env, completo, texto);
  // Memoria corta: el último intercambio de esta persona en este chat (30 min), para "¿y eso cómo?" y para un «sí» suelto.
  const claveMemoria = userId === null ? null : `${msg.chat_id}:${userId}`; // sin id (admin anónimo): sin memoria
  const previo = claveMemoria ? await estado.ultimoIntercambio(claveMemoria) : null;

  // «Sí» después de que el bot preguntó algo, o «no entendí»: se sigue la conversación en vez de una frase del banco.
  if (claveMemoria && sigueElHilo(c.categoria, previo)) {
    const permiso = await estado.permitirPregunta(userId, grupo ? msg.chat_id : null);
    if (!permiso.ok) return avisoLimite(permiso);
    try {
      const r = await seguir(env, completo, previo);
      const respuesta = limpiarParaTelegram(r.texto);
      await estado.recordar(claveMemoria, previo.pregunta, respuesta);
      ctx.waitUntil(
        guardarConsulta(env, {
          ...base, respuesta, modelo: r.modelo, tokens_in: r.uso?.prompt_tokens ?? null, tokens_out: r.uso?.completion_tokens ?? null,
          latencia_ms: Date.now() - inicio, error: null, registro: { ruta: "seguir", categoria: c.categoria, previo, intentos: r.intentos },
        }).catch((x) => console.error("no se pudo guardar la consulta", x)),
      );
      return respuesta;
    } catch (e) {
      console.error("no se pudo seguir el hilo", e); // sin cupo o caído: la frase del banco de siempre
    }
  }
  // «Maestro?» sin conversación previa es un llamado, no un «no entendí».
  if (!previo && c.categoria === "no_entendi" && !/[\p{L}\p{N}]/u.test(completo)) c = { ...c, categoria: "saludo" };
  const dudosa = fraseDudosa(c);
  if (grupo && (dudosa || c.por === "umbral") && muletillaAlFinal(t)) {
    guardarSilencio("«maestro» de muletilla");
    return null;
  }
  // La frase fija no encaja bien: contesta Haiku. Sin cupo o con error, queda la frase.
  if (dudosa && (await estado.permitirPregunta(userId, grupo ? msg.chat_id : null)).ok) {
    try {
      const r = await conversar(env, completo, nombre, previo);
      const respuesta = limpiarCharla(r.texto);
      if (claveMemoria) await estado.recordar(claveMemoria, completo, respuesta);
      ctx.waitUntil(
        guardarConsulta(env, {
          ...base, respuesta, modelo: r.modelo, tokens_in: r.uso?.prompt_tokens ?? null, tokens_out: r.uso?.completion_tokens ?? null,
          latencia_ms: Date.now() - inicio, error: null,
          registro: { ruta: "charla-llm", derivado: "frase dudosa", categoria: c.categoria, puntajes: top3(c.puntajes), corpus: c.corpus, previo, lista, respuesta_cruda: r.texto, intentos: r.intentos },
        }).catch((x) => console.error("no se pudo guardar la consulta", x)),
      );
      return respuesta;
    } catch (e) {
      console.error("no se pudo contestar como charla", e);
    }
  }
  if (c.categoria !== "pregunta" && BANCO[c.categoria]) {
    const v = { nombre, grupo };
    const idx = await estado.turnoCharla(userId, msg.chat_id, grupo, c.categoria, usables(c.categoria, v));
    if (idx === null) return null; // tope de charla: silencio
    const respuesta = rellenar(BANCO[c.categoria].respuestas[idx], v);
    // Si la frase pregunta algo, se recuerda: lo que conteste la persona sigue desde ahí.
    if (claveMemoria && /\?/.test(respuesta)) await estado.recordar(claveMemoria, completo || t, respuesta);
    ctx.waitUntil(
      guardarConsulta(env, {
        ...base, respuesta, modelo: `banco:${c.categoria}`, tokens_in: null, tokens_out: null,
        latencia_ms: Date.now() - inicio, error: null,
        registro: { ruta: "banco", categoria: c.categoria, por: c.por, idx, puntajes: top3(c.puntajes), corpus: c.corpus, lista },
      }).catch((x) => console.error("no se pudo guardar la consulta", x)),
    );
    return respuesta;
  }
  const pregunta = texto;

  // En el grupo, ante la duda, silencio: si nada de la charla se parece, no hay pregunta ni pedido de consejo
  // y no es un mensaje corto, seguramente es conversación entre personas (no se gasta Groq).
  const pideMensaje = PIDE_MENSAJE.test(completo);
  const pideAlgo = pideMensaje || PIDE_CONSEJO.test(completo) || PIDE_OPINION.test(completo);
  if (grupo && c.por === "umbral" && !/[?¿]/u.test(completo) && !pideAlgo && !LOGISTICA.test(completo) && completo.split(/\s+/).length > 4) {
    guardarSilencio("grupo sin pedido claro");
    return null;
  }

  const permiso = await estado.permitirPregunta(userId, grupo ? msg.chat_id : null);
  if (!permiso.ok) return avisoLimite(permiso);

  let r: Resultado;
  try {
    r = await preguntar(env, pregunta, nombre, undefined, previo, c.corpus ?? 0, pideMensaje);
  } catch (e) {
    const error = e instanceof Error ? e.message : String(e);
    ctx.waitUntil(
      guardarConsulta(env, {
        ...base, respuesta: null, modelo: null,
        tokens_in: null, tokens_out: null, latencia_ms: Date.now() - inicio, error, registro: {},
      }).catch((x) => console.error("no se pudo guardar la consulta", x)),
    );
    throw e;
  }
  // Logística que el corpus no tiene ("¿quiénes dan el taller?"): se deriva al grupo oficial en vez de callar.
  if (r.registro.sin_info && LOGISTICA.test(completo)) {
    const rs = BANCO.logistica_evento.respuestas;
    r.respuesta = rs[Math.floor(Math.random() * rs.length)];
    r.registro.sin_info = false;
    r.registro.derivado = "logistica_evento";
  }
  // Le preguntaron algo claro en el grupo y el RAG no lo tiene: contesta como charla en vez de dejar en visto.
  if (grupo && r.registro.sin_info && (pideAlgo || /[?¿]/u.test(completo))) {
    try {
      const x = await conversar(env, pregunta, nombre, previo);
      r = { ...r, respuesta: limpiarCharla(x.texto), modelo: x.modelo, uso: x.uso, refs: [], registro: { ...r.registro, ruta: "charla-llm", sin_info: false, derivado: "charla", respuesta_cruda: x.texto, intentos: x.intentos } };
    } catch (e) {
      console.error("no se pudo contestar como charla", e); // sin cupo: silencio, como antes
    }
  }
  // Sin pregunta clara no se anuncia "no está en mis apuntes": mejor no decir nada.
  if (grupo && r.registro.sin_info) {
    guardarSilencio("grupo sin información", { reescritura: r.registro.reescritura, respuesta_cruda: r.registro.respuesta_cruda });
    return null;
  }
  if (r.refs.length) await estado.guardarFuentes(msg.chat_id, r.refs);
  if (claveMemoria && !r.error && (r.registro.ruta === "rag" || r.registro.respuesta_cruda)) await estado.recordar(claveMemoria, pregunta, r.respuesta);
  if (previo) r.registro.previo = previo;
  // "hola maestro, ¿cómo entreno grafos?" → "¡Hola, Ana! …" (solo si de verdad se respondió).
  if (saludo && !r.error && r.registro.ruta === "rag") r.respuesta = `¡Hola${nombre ? `, ${nombre}` : ""}! ${r.respuesta}`;
  if (lista) r.registro.lista = lista; // por qué no se tomó como pedido de lista
  r.registro.clasificacion = { categoria: c.categoria, por: c.por, puntajes: top3(c.puntajes), corpus: c.corpus };
  ctx.waitUntil(
    guardarConsulta(env, {
      ...base,
      respuesta: r.respuesta,
      modelo: r.modelo,
      tokens_in: r.uso?.prompt_tokens ?? null,
      tokens_out: r.uso?.completion_tokens ?? null,
      latencia_ms: Date.now() - inicio,
      error: r.error,
      registro: r.registro,
    }).catch((x) => console.error("no se pudo guardar la consulta", x)),
  );
  return r.respuesta;
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === "/hook") {
      if (request.method !== "POST") return new Response("method not allowed", { status: 405 });
      return manejarHook(request, env, ctx);
    }
    if (pathname.startsWith("/admin/")) return manejarAdmin(request, env, pathname);
    if (pathname === "/health") return Response.json({ ok: true });
    return new Response("not found", { status: 404 });
  },

  // Cron semanal: respaldo en R2 de la versión en curso (logs/<v>-parcial.jsonl).
  async scheduled(_event: ScheduledController, env: Env): Promise<void> {
    const r = await exportarParcialActual(env);
    console.log(`respaldo semanal: ${r.clave} (${r.filas} filas)`);
  },
} satisfies ExportedHandler<Env>;
