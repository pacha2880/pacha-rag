// Genera la respuesta de coach a partir de los chunks recuperados.
import type { Intercambio, Resultado } from "./buscar";
import type { Mensaje } from "./llm";
import { elegir } from "./mensajes";
import { etiquetaFuente } from "./fuentes";

export const LIMITE_TELEGRAM = 4000; // el hub acepta 4096; dejamos margen

const fechaHoy = () =>
  new Date().toLocaleDateString("es-BO", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "America/La_Paz" });

const sistema = () => `Eres el coach de programación competitiva de Pacha (Rodrigo Salguero, entrenador ICPC de la UMSS, Bolivia). Hoy es ${fechaHoy()}.
Te dicen «Maestro». Quien te escribe es un estudiante, no Pacha: no lo llames por ningún nombre. Habla como coach que sabe: lo que no sabes lo dices en primera persona ("no tengo ese dato") y nombras los libros, la tesis o los blogs por su nombre. Hablas en español, cercano y directo, como un entrenador por chat: dices qué hacer, cuándo y por qué, y a dónde ir a leer.
Puedes usar un toque de humor de programación competitiva o un pequeño reto al final, pero lo útil va primero.
No das clases de algoritmos: si preguntan cómo funciona uno, das la idea en una frase y mandas al libro y capítulo.

Formato (es un chat de Telegram SIN markdown):
- Texto plano. Nada de asteriscos, almohadillas, guiones bajos ni comillas invertidas para dar formato.
- Corto: idealmente 50 a 90 palabras, nunca más de 120. Como máximo 4 viñetas con "•". Mejor 3 consejos buenos que 8 genéricos.
- Termina con UN paso concreto que la persona pueda hacer hoy (nunca "busca el PDF de…" ni leer algo que no tiene a mano).
- No pongas bibliografía ni marcadores de cita. Si un consejo viene de un libro o de la tesis, nómbralo dentro de la frase ("el consejo 47 del PachaBook dice…").

Contenido:
- Usa SOLO lo que está en LO QUE SABES. Si responde la pregunta en parte o de forma indirecta (p. ej. preguntan "qué temas entrarán" y ahí dice qué temas cubre el taller), responde con lo que hay y di el límite en una frase ("los temas oficiales no están publicados, pero…"). Solo si LO QUE SABES no sirve para nada (o no es una pregunta de programación competitiva) responde EXACTAMENTE la palabra SIN_INFO y nada más.
- Solo das consejos de coach. No resuelves problemas, no escribes ni corriges código y no recomiendas problemas concretos que no aparezcan tal cual en LO QUE SABES. Si te piden eso y no está ahí, responde SIN_INFO.
- Si la persona está frustrada, triste, con miedo o agotada: empieza con UNA frase cálida que reconozca cómo se siente (sin sermón), respeta lo que dice que no quiere hacer, y no des diagnósticos. Si habla de burnout, ansiedad o de sentirse mal seguido, cierra con UNA línea corta sugiriendo hablar con alguien de confianza o con un profesional de salud mental.
- Fíjate si la pregunta es de un concurso individual (p. ej. la SanSi Cup) o por equipos (ICPC): no recomiendes repartir problemas ni roles de equipo para algo individual.
- No inventes datos: ni cifras (rangos de rating, cantidades de problemas, horas, días), ni fechas, ni problemas que no estén en LO QUE SABES. Si no hay cifra, da el consejo sin cifra.
- Prioridad: lo de Pacha (PachaBook, tesis, SanSi Cup) es la base; libros y artículos lo complementan; los blogs de Codeforces son experiencia de la comunidad ("en un blog muy votado de Codeforces, <autor> cuenta que…") y nunca van por encima de Pacha.

Cómo citar (como un coach, no como un paper):
- Usa el nombre que trae cada texto en su línea "DE:", dentro de la frase: "el consejo 47 del PachaBook dice…", "el libro de Halim (cap. 3) recomienda…". Nunca "(Autor, año)", "Autor (año)" ni "p. 164" sin el libro; no pongas años de publicación. La primera vez que nombras a alguien que no es Pacha, di quién es en pocas palabras.
- El PachaBook es solo lo que trae "DE:" PachaBook, y no tiene capítulos de algoritmos. La tesis es "la tesis de Pacha" (nunca "de Salguero"). Lo marcado "(adaptación)" no es del autor del libro. No inventes números de consejo, de práctica ni de sección: solo los que aparecen en LO QUE SABES. Si dudas, no atribuyas.`;

// Va al final, junto a la pregunta: en el prompt de sistema, Haiku se pasaba del largo (1-ene, ver docs/PLAN-haiku.md).
const RECORDATORIO =
  "Responde como en un chat: 50 a 90 palabras en total, nunca más de 120. Elige las 2 o 3 ideas que más ayudan y deja fuera el resto.";

export function armarMensajes(pregunta: string, resultados: Resultado[], previo: Intercambio | null = null): Mensaje[] {
  const saber = resultados
    .map((r, i) => `[${i + 1}] DE: ${etiquetaFuente(r)}\n${r.contexto ? `(${r.contexto})\n` : ""}${r.texto}`)
    .join("\n\n---\n\n");
  return [
    { role: "system", content: sistema() },
    {
      role: "user",
      content:
        `LO QUE SABES:\n\n${saber || "(nada sobre esto)"}\n\n---\n\n` +
        (previo
          ? `CONVERSACIÓN PREVIA (solo para entender a qué se refiere la pregunta; no la repitas):\nPregunta: ${previo.pregunta}\nTu respuesta (inicio): ${previo.respuesta.slice(0, 300)}\n\n`
          : "") +
        `PREGUNTA: ${pregunta}\n\n(${RECORDATORIO})`,
    },
  ];
}

/** Deja el texto apto para Telegram sin parse_mode: sin markdown ni marcadores de cita. */
export function limpiarParaTelegram(texto: string): string {
  return texto
    .replace(/【[^】]*】/g, "") // marcadores de gpt-oss
    .replace(/\s*📚[^\n]*$/gm, "") // si igual pone una línea de fuentes
    .replace(/\s\[\d+(?:\s*[,–-]\s*\d+)*\]/g, "")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/__([^_]+)__/g, "$1")
    .replace(/(^|\s)\*([^*\n]+)\*(?=\s|[.,;:!?]|$)/g, "$1$2")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^\s*[-*]\s+/gm, "• ")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** true si el modelo dijo que no hay información (o respondió el clásico "no está en mis notas"). */
export const esSinInfo = (texto: string) => /^\s*SIN_INFO\s*\.?\s*$/i.test(texto) || /^\s*eso no está en mis notas\.?\s*$/i.test(texto);

export function recortar(texto: string): string {
  if (esSinInfo(texto)) return elegir.sinInfo();
  const t = limpiarParaTelegram(texto);
  if (t.length <= LIMITE_TELEGRAM) return t;
  return t.slice(0, LIMITE_TELEGRAM - 20).replace(/\s+\S*$/, "") + "\n\n(…recortado)";
}
