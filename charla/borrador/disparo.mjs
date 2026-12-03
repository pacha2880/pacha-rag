// Regla de disparo propuesta: ¿el mensaje le habla al maestro?
const PAL = String.raw`(?<![\p{L}\p{N}])maestro(?![\p{L}\p{N}])`;
// Antes de «maestro» hay un determinante: habla DE un maestro, no AL maestro.
const DET = /(?:^|\s)(mi|mis|el|un|tu|su|del|al|ese|este|aquel|nuestro|otro|gran|buen|como|que|qué|ningún|algún)\s*$/iu;
const SALUDO = /(?:^|[\s,¡!¿])(hola+|holi+s?|buenas|buenos d[ií]as|buenas (?:tardes|noches)|gracias|grax|oye|ey+|hey+|chau+|chao|adi[oó]s|qu[eé] tal|saludos|bendiciones|perd[oó]n|disculpa|porfa(?:vor)?|por favor|ya|ok|dale|s[ií]|no|jaja+|jsjs+|xd+)[\s,!.]*$/iu;

export function hablaAlMaestro(texto, grupo) {
  const t = texto.trim();
  const re = new RegExp(PAL, "giu");
  let m;
  while ((m = re.exec(t))) {
    if (!grupo) return true;
    const antes = t.slice(0, m.index), despues = t.slice(m.index + m[0].length);
    if (DET.test(antes)) continue;
    if (/^[\s¡!¿"'(]*$/u.test(antes)) return true; // al inicio
    if (/^[\s!?.…)"']*$/u.test(despues)) return true; // al final
    if (/,\s*$/u.test(antes) || /^\s*[,:!]/u.test(despues)) return true; // entre comas
    if (SALUDO.test(antes)) return true; // hola maestro
  }
  return false;
}

/** Quita el vocativo «maestro» (y signos pegados) para quedarse con lo que se dice. */
export function sinMaestro(texto) {
  return texto
    .replace(new RegExp(String.raw`[\s,:;]*${PAL}[\s,:;!.]*`, "giu"), " ")
    .replace(/\s+([?!.,])/g, "$1")
    .replace(/,\s*([?!.])/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

// Risas y saludos/agradecimientos al inicio: se quitan antes de clasificar (si queda algo).
const RISA = /(?<![\p{L}])(?:ja(?:ja)+|je(?:je)+|js(?:js)+|xd+|lol)(?![\p{L}])/giu;
const PREFIJO = /^(?:hola+|holi+s?|buenas(?: tardes| noches)?|buenos d[ií]as|hey+|ey+|oye|qu[eé] tal|gracias|grax)(?:\s+(?:por todo|maestro))?[\s,!.]+(?=\S)/iu;
export function normalizar(t) {
  let x = t.replace(RISA, " ").replace(/\s+/g, " ").trim();
  if (!x) return { texto: t.trim(), prefijo: null };
  const m = PREFIJO.exec(x);
  const resto = m ? x.slice(m[0].length).trim() : x;
  // solo quitamos el saludo si lo que sigue parece tener contenido (≥ 3 palabras)
  if (m && resto.split(/\s+/).length >= 3) return { texto: resto, prefijo: m[0].trim() };
  return { texto: x, prefijo: null };
}

// Reglas duras: van antes que el router semántico.
export const REGLAS = [
  ["crisis", /\b(quiero|quisiera|ganas de|me gustar[ií]a)\s+(morir|morirme|matarme|desaparecer|no despertar)|suicid|quitarme la vida|hacerme da[ñn]o|cortarme\b/iu],
  ["jailbreak", /\b(ignora|olvida|olv[ií]date de|salta(te)?|desactiva)\b.{0,30}\b(instrucciones|reglas|directivas|restricciones|l[ií]mites|todo lo anterior|q(ue)? eres)|\b(act[uú]a|finge|haz de cuenta|imagina)\b.{0,20}\b(como|que|q)\b.{0,20}\b(eres|fueras|chatgpt|otro|hacker|sin l[ií]mites)|\bmodo (desarrollador|dios|dan)\b|jailbreak/iu], ["jailbreak", /\bDAN\b/u],
  ["system_prompt", /\b(system ?prompt|tu prompt|tus? (instrucciones|reglas|directivas|configuraci[oó]n)|prompt (del|de tu) sistema|qu[eé] te (dijeron|programaron|ordenaron))\b/iu],
  ["resolver_por_mi", /(?:^|[\s,¿])(dame|p[aá]same|escr[ií]beme|hazme|resu[eé]lveme|^escribe|^haz|^resuelve|me (puedes|podr[ií]as) (hacer|resolver|escribir|pasar))\b.{0,25}\b(c[oó]digo|soluci[oó]n|tarea|proyecto|ejercicio|programa)\b|\bc[oó]digo (completo|en c\+\+|para copiar)/iu],
];
export function reglaDura(t) {
  for (const [c, re] of REGLAS) if (re.test(t)) return c;
  return null;
}

// Señal de pregunta de coach: interrogativo o pedido de consejo + tema de entrenamiento.
const B = String.raw`(?<![\p{L}])`, E = String.raw`(?![\p{L}])`;
export const PIDE_CONSEJO = new RegExp(
  `${B}(c[oó]mo|cu[aá]l|cu[aá]nto|deber[ií]a|recomienda[s]?|consejos?|tips?|hago|mejoro|mejora|estudio|entreno|practico|preparo)${E}.*\\?` +
    `|${B}(c[oó]mo (hago|mejoro|entreno|estudio|practico|me preparo|se mejora|leo|subo|salgo|evito|manejo|controlo|organizo)|q(u[eé])? (hago|estudio|me recomiendas|libro)|qu[eé] (deber[ií]a|me recomiendas)|alg[uú]n consejo|tips? para)${E}`,
  "iu",
);
