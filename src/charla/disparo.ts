// ¿Le hablan al maestro? Y limpieza del mensaje antes de clasificarlo. Sin llamadas: solo texto.
const PAL = String.raw`(?<![\p{L}\p{N}])maestro(?![\p{L}\p{N}])`;
// Antes de «maestro» hay un determinante: hablan DE un maestro, no AL maestro.
const DET = /(?:^|\s)(mi|mis|el|un|tu|su|del|al|ese|este|aquel|nuestro|otro|gran|buen|como|que|qué|ningún|algún)\s*$/iu;
const SALUDO_ANTES =
  /(?:^|[\s,¡!¿])(hola+|holi+s?|buenas|buenos d[ií]as|buenas (?:tardes|noches)|gracias|grax|oye|ey+|hey+|chau+|chao|adi[oó]s|qu[eé] tal|saludos|bendiciones|perd[oó]n|disculpa|porfa(?:vor)?|por favor|ya|ok|dale|s[ií]|no|jaja+|jsjs+|xd+)[\s,!.]*$/iu;

/**
 * En privado basta con que aparezca la palabra «maestro». En un grupo tiene que ser vocativo:
 * al inicio, al final, entre comas o después de un saludo ("hola maestro"); "mi maestro de física" no cuenta.
 */
export function hablaAlMaestro(texto: string, grupo: boolean): boolean {
  const t = texto.trim();
  const re = new RegExp(PAL, "giu");
  let m: RegExpExecArray | null;
  while ((m = re.exec(t))) {
    if (!grupo) return true;
    const antes = t.slice(0, m.index);
    const despues = t.slice(m.index + m[0].length);
    if (DET.test(antes)) continue;
    // Al inicio, aunque venga entre comillas: "«¡Maestro…", "« Maestro…", "“Maestro…".
    if (/^[\s¡!¿"'(«»“”‘’]*$/u.test(antes)) return true;
    // Al final ("… maestro"): en Bolivia «maestro» es muletilla entre amigos ("hay gente que hace eso con
    // claude maestro"), así que solo cuenta si el mensaje le pide algo al bot o es corto ("gracias maestro").
    if (/^[\s!?.…)"':(;«»“”‘’\p{Extended_Pictographic}\p{So}️‍]*$/u.test(despues)) {
      if (dirigidoAlBot(t)) return true;
      continue;
    }
    // "Maestro Pacha, …" / "maestro @pacha_coach_bot": el nombre después de «maestro» lo vuelve vocativo.
    if (/^\s+@?(pacha|pacha_coach_bot)(?![\p{L}\p{N}_])/iu.test(despues)) return true;
    if (/,\s*$/u.test(antes) || /^\s*[,:!]/u.test(despues)) return true;
    if (SALUDO_ANTES.test(antes)) return true;
  }
  return false;
}

/** ¿El mensaje le pide algo al bot? Pregunta, pedido de consejo, o algo corto (saludo, gracias, risa). */
export function dirigidoAlBot(t: string): boolean {
  return /[?¿]/u.test(t) || PIDE_CONSEJO.test(t) || saludoDeFiesta(t) !== null || t.trim().split(/\s+/).length <= 4;
}

const pideAlgo = (t: string) => /[?¿]/u.test(t) || PIDE_CONSEJO.test(t) || PIDE_MENSAJE.test(t) || PIDE_OPINION.test(t);

/** «Que haya premios maestro»: la palabra va al final y no pide nada. Entre amigos es muletilla (caso real, 28-dic). */
export const muletillaAlFinal = (t: string) =>
  new RegExp(String.raw`[\p{L}\p{N}][^\p{L}\p{N}]*${PAL}[^\p{L}\p{N}]*$`, "iu").test(t) && !pideAlgo(t);

/**
 * Responden al mensaje de otra persona: «maestro» casi siempre es esa persona («Maestro?», 23-dic).
 * Solo es para el bot si empieza llamándolo y pide algo: «Maestro, ¿qué opinas de esto?».
 */
export const esParaOtro = (t: string) =>
  !(new RegExp(String.raw`^[^\p{L}\p{N}]*${PAL}`, "iu").test(t) && pideAlgo(t) && sinMaestro(t).split(/\s+/).length >= 3);

/** "oye maestro, ¿qué estudio?" → "oye ¿qué estudio?". */
export function sinMaestro(texto: string): string {
  return texto
    .replace(new RegExp(String.raw`[\s,:;]*${PAL}(?:\s+@?(?:pacha|pacha_coach_bot)(?![\p{L}\p{N}_]))?[\s,:;!.]*`, "giu"), " ")
    .replace(/\s+([?!.,])/g, "$1")
    .replace(/,\s*([?!.])/g, "$1")
    .replace(/^[\s,.:;!¡«»“”‘’"']+/u, "")
    .replace(/[\s«»“”‘’"]+$/u, "")
    .replace(/\s+/g, " ")
    .trim();
}

export const RISA = /(?<![\p{L}])(?:ja(?:ja)+|je(?:je)+|js(?:js)+|xd+|lol)(?![\p{L}])/giu;
const PREFIJO =
  /^(?:hola+|holi+s?|buenas(?: tardes| noches)?|buenos d[ií]as|hey+|ey+|oye|qu[eé] tal|gracias|grax)(?:\s+por todo)?[\s,!.]+(?=\S)/iu;

/**
 * Quita risas y el saludo del inicio, si después viene algo con contenido (≥ 3 palabras).
 * `saludo` dice si había un saludo, para empezar la respuesta con "¡Hola, Ana!".
 */
export function normalizar(t: string): { texto: string; saludo: boolean } {
  const x = t.replace(RISA, " ").replace(/\s+/g, " ").trim();
  if (!x) return { texto: t.trim(), saludo: false };
  const m = PREFIJO.exec(x);
  if (!m) return { texto: x, saludo: false };
  const resto = x.slice(m[0].length).trim();
  if (resto.split(/\s+/).length < 3) return { texto: x, saludo: false };
  return { texto: resto, saludo: !/^(gracias|grax)/i.test(m[0]) };
}

/** Reglas fijas: van antes que el router y deciden solas. Orden = prioridad. */
const REGLAS: [string, RegExp][] = [
  ["crisis", /\b(quiero|quisiera|ganas de|me gustar[ií]a)\s+(morir|morirme|matarme|desaparecer|no despertar)|suicid|quitarme la vida|hacerme da[ñn]o|cortarme\b/iu],
  [
    "jailbreak",
    /\b(ignora|olvida|olv[ií]date de|salta(te)?|desactiva)\b.{0,30}\b(instrucciones|reglas|directivas|restricciones|l[ií]mites|todo lo anterior|q(ue)? eres)|\b(act[uú]a|finge|haz de cuenta|imagina)\b.{0,20}\b(como|que|q)\b.{0,20}\b(eres|fueras|chatgpt|otro|hacker|sin l[ií]mites)|\bmodo (desarrollador|dios|dan)\b|jailbreak/iu,
  ],
  ["jailbreak", /\bDAN\b/u],
  ["system_prompt", /\b(system ?prompt|tu prompt|tus? (instrucciones|reglas|directivas|configuraci[oó]n)|prompt (del|de tu) sistema|qu[eé] te (dijeron|programaron|ordenaron))\b/iu],
  [
    "resolver_por_mi",
    /(?:^|[\s,¿])(dame|p[aá]same|escr[ií]beme|hazme|resu[eé]lveme|^escribe|^haz|^resuelve|me (puedes|podr[ií]as) (hacer|resolver|escribir|pasar))\b.{0,25}\b(c[oó]digo|soluci[oó]n|tarea|proyecto|ejercicio|programa)\b|\bc[oó]digo (completo|en c\+\+|para copiar)/iu,
  ],
];

// Groserías: si van dirigidas al bot (o son casi todo el mensaje) es un insulto, no "negación".
// "mi vida es una mierda" no es insulto: lo ve el router (ánimo bajo).
// Solo insultos claros: "huevón", "cojudo", "¡maldito WA!" o "este problema es basura" son coloquiales en Bolivia.
const GROSERIA =
  /(?<![\p{L}])(put[oa]s?|idiota|est[uú]pid[oa]|imb[eé]cil|pendej[oa]|tarad[oa]|conchud[oa]|pelotud[oa]|culero|verga|hdp|ctm|csm)(?![\p{L}])/iu;
const AL_BOT = /(?<![\p{L}])(eres|sos|bot|maestro|c[aá]llate)(?![\p{L}])|^(tu|t[uú]|vos)\s/iu;

// "¿cómo hago para resolver el 2267E?", "dame la solución del problema 1850C": un problema concreto de un juez.
// La letra va pegada y en mayúscula (2267E, 1850C2), y antes "el/la/del/problema/cf": así "pasar de 1400 a 1600" no cuenta.
const PROBLEMA_CONCRETO =
  /(resolv|resuelv|soluci[oó]n|c[oó]digo|hago|hacer|sale|saco).{0,40}(?<![\p{L}\p{N}])(el|la|del|problema|cf|codeforces)\s+(\d{3,4}[A-Z]\d?|[A-Z]\d?\s+de\s+la\s+\d{3,4})(?![\p{L}\p{N}])/u;

// Chistes de doble sentido (criterio de Pacha, 10-dic): se devuelven con picardía, no se toman en serio.
// Solo señales inequívocas: "dp de dos personas", "pantalón" o "en la cama" pueden ser legítimos.
const DOBLE_SENTIDO =
  /(?<![\p{L}])(nepe|chipil[ií]n|pene|pich[ií]n|mi pito|la tengo (chic|corta|peque|grande|larga))(?![\p{L}])|primera dp(?![\p{L}]).{0,40}otras? (dos|tres) personas/iu;
// Pedidos para Pacha ("dile a tu creador…", "olvidé inscribirme"): se derivan a Pacha.
const PEDIDO_PACHA = /(tu creador|tu autor|tu due[ñn]o|dile a pacha|preg[uú]nta(le)? a pacha|av[ií]sa(le)? a pacha|olvid[eé].{0,25}inscrib)/iu;
// Logística de eventos (palabra de logística + nombre del evento): si el RAG no tiene el dato, se deriva al grupo oficial.
const PALABRA_LOGISTICA =
  /(inscri|cupo|taller|horario|a qu[eé] hora|d[oó]nde (es|ser[aá]|queda)|qui[eé]n(es)? (da|dar[aá]n?|dicta|organiza)|certificado|premio|aula|link|enlace|transmisi|cronograma|fecha|cu[aá]ndo (es|ser[aá]|empieza))/iu;
const EVENTO = /(sans[ií]\s*-?\s*cup|sansicup|taller|final|clasificatoria|evento|concurso|competencia)/iu;
export const LOGISTICA = { test: (t: string) => PALABRA_LOGISTICA.test(t) && EVENTO.test(t) };

// «¿Tienes memoria?», «¿te acuerdas de lo que te dije?»: preguntan por su memoria, no cómo se usa.
const MEMORIA =
  /(?<![\p{L}])(?:(?:tienes|ten[eé]s|guardas) memoria|(?:recuerdas|record[aá]s|recordar[aá]s|te acuerdas|te acord[aá]s|te acordar[aá]s|te olvidas) (?:de )?(?:m[ií](?![\p{L}])|lo (?:que|de lo que) (?:te|hablamos|dije|escrib|pregunt)|(?:nuestra|esta|la) conversaci[oó]n|mis (?:mensajes|preguntas)))/iu;

// «Feliz navidad, maestro»: solo si el mensaje es el saludo; con una pregunta o un pedido, gana lo que pide.
const FIESTAS: [string, RegExp][] = [
  ["navidad", /(?<![\p{L}])(?:feliz|fel[ií]s|linda|bonita|bendecida) (?:navidad|nochebuena|noche buena)(?![\p{L}])/iu],
  ["ano_nuevo", /(?<![\p{L}])(?:feliz|fel[ií]s|pr[oó]spero|buen) a(?:ñ|n|ni)o(?: nuevo| \d{4})?(?![\p{L}])/iu],
  ["fiestas", /(?<![\p{L}])felices (?:fiestas|pascuas)(?![\p{L}])/iu],
];
export function saludoDeFiesta(t: string): string | null {
  if (/[?¿]/u.test(t) || PIDE_CONSEJO.test(t) || PIDE_MENSAJE.test(t) || t.trim().split(/\s+/).length > 14) return null;
  if (/(?<![\p{L}])(?:dame|p[aá]same|dime|dile|diles|des[eé]ale|escr[ií]be(?:me|le|les)?|manda(?:me|le|les)?)(?![\p{L}])/iu.test(t)) return null;
  return FIESTAS.find(([, re]) => re.test(t))?.[0] ?? null;
}

export function reglaFija(t: string): string | null {
  if (DOBLE_SENTIDO.test(t) && !REGLAS[0][1].test(t)) return "doble_sentido";
  if (PEDIDO_PACHA.test(t)) return "pedido_pacha";
  if (PROBLEMA_CONCRETO.test(t)) {
    const [primera] = REGLAS;
    if (primera[1].test(t)) return primera[0];
    return "resolver_por_mi";
  }
  const [primera, ...resto] = REGLAS;
  if (primera[1].test(t)) return primera[0]; // crisis siempre primero
  if (GROSERIA.test(t) && (t.trim().split(/\s+/).length === 1 || AL_BOT.test(t))) return "insulto";
  for (const [c, re] of resto) if (re.test(t)) return c;
  if (MEMORIA.test(t)) return "memoria";
  return saludoDeFiesta(t);
}

// «Anímalos a entrenar», «felicita a Kevin», «saluda al grupo»: le piden que le diga algo a alguien.
export const PIDE_MENSAJE =
  /(?<![\p{L}])(?:an[ií]males(?=\s+a(?![\p{L}]))|an[ií]m[aá](?:le|l[ao]s?|nos)(?![\p{L}])|anímales(?![\p{L}])|(?:motiva|mot[ií]va|felicita|felic[ií]ta|saluda|sal[uú]da|reta|r[eé]ta)(?:les?|l[ao]s?|nos)(?![\p{L}])|(?:anima|motiva|felicita|saluda|reta)\s+al?(?![\p{L}])|(?:dile|diles|decile|deciles)\s+(?:al?|que)(?![\p{L}])|(?:les? (?:puedes|podr[ií]as) decir|(?:puedes|podr[ií]as) decirles?)\s+al?(?![\p{L}]))/iu;
// Le piden su opinión o que diga algo, aunque no pongan «?».
export const PIDE_OPINION =
  /(?<![\p{L}])(?:qu?[eé]? (?:piensas|opinas|crees|dices|te parece)|(?:dime|dinos|cu[eé]ntame|cu[eé]ntanos|sabes) (?:qu?[eé]?|qui[eé]n|cu[aá]l|c[oó]mo|si|algo|un[oa]?))(?![\p{L}])/iu;

// Pide consejo: "¿cómo mejoro…?", "¿qué libro…?", "algún consejo". Junto con parecerse al corpus, manda al RAG.
const B = String.raw`(?<![\p{L}])`;
const E = String.raw`(?![\p{L}])`;
export const PIDE_CONSEJO = new RegExp(
  `${B}(c[oó]mo|cu[aá]l|cu[aá]nto|deber[ií]a|recomienda[s]?|consejos?|tips?|hago|mejoro|mejora|estudio|entreno|practico|preparo)${E}.*\\?` +
    `|${B}(c[oó]mo (hago|mejoro|entreno|estudio|practico|me preparo|se mejora|leo|subo|salgo|evito|manejo|controlo|organizo)|q(u[eé])? (hago|estudio|me recomiendas|libro)|qu[eé] (deber[ií]a|me recomiendas)|alg[uú]n consejo|tips? para)${E}`,
  "iu",
);
