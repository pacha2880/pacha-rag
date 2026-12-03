// Mensajes pregrabados: cortos, amigables y al azar entre 10 variantes para que no suenen a robot.

const azar = <T>(xs: readonly T[]): T => xs[Math.floor(Math.random() * xs.length)];

/** Una persona llegó a 10 preguntas en la última hora. `h` = "en 5 minutos y 30 segundos". */
export const LIMITE_PERSONA = [
  (h: string) => `¡Vas a full! 🏃 Tomemos un respiro, vuelve ${h} y seguimos.`,
  (h: string) => `Muchas preguntas seguidas 😅 Practica un rato y vuelve ${h}.`,
  (h: string) => `Pausa de coach ⏸️ Resuelve un problema y hablamos ${h}.`,
  (h: string) => `Te ganaste un descanso 😄 Nos vemos ${h}.`,
  (h: string) => `Llegaste a mi límite por hora 🙌 Vuelve ${h}.`,
  (h: string) => `Resolver le gana a preguntar 💪 Te espero ${h}.`,
  (h: string) => `Hora de codear, no de preguntar 👨‍💻 Seguimos ${h}.`,
  (h: string) => `¡Qué ganas! 🔥 Pero vuelve ${h} y continuamos.`,
  (h: string) => `Un problemita mientras tanto y hablamos ${h} 🧩`,
  (h: string) => `Me tomo un café ☕ Vuelve ${h}.`,
] as const;

/** El grupo llegó a su tope de preguntas por hora (entre todos). */
export const LIMITE_GRUPO = [
  (h: string) => `Este grupo está on fire 🔥 Llegamos al tope de la hora; seguimos ${h}.`,
  (h: string) => `Muchas preguntas en el grupo 😅 Retomamos ${h}.`,
  (h: string) => `Pausa grupal ⏸️ A practicar lo que vimos, y volvemos ${h}.`,
  (h: string) => `Grupo curioso 🤓 Ya llegué al límite de la hora; hablamos ${h}.`,
  (h: string) => `Hora de codear en equipo 👨‍💻 Vuelvo a responder ${h}.`,
  (h: string) => `Mucha actividad por aquí 🙌 Seguimos ${h}.`,
  (h: string) => `Me tomo un respiro con el grupo ☕ Nos vemos ${h}.`,
  (h: string) => `Tope de la hora alcanzado 🏁 Retomamos ${h}.`,
  (h: string) => `Resolver le gana a preguntar 💪 Vuelvo al grupo ${h}.`,
  (h: string) => `El grupo me ganó por cansancio 😄 Hablamos ${h}.`,
] as const;

/** Se acabó el cupo de todos los modelos. */
export const SIN_CUPO = [
  (h: string) => `Estoy recargando energías 🔋 Vuelvo ${h}.`,
  (h: string) => `Hoy me hicieron muchas preguntas 😅 Vuelvo ${h}.`,
  (h: string) => `Me quedé sin pilas 🪫 Nos vemos ${h}.`,
  (h: string) => `Pausa técnica ⏸️ Vuelvo ${h}. Mientras, el PachaBook: https://pacha2880.github.io/pachabook/`,
  (h: string) => `Necesito un respiro 😮‍💨 Pregúntame ${h}.`,
  (h: string) => `Cerré por hoy… casi 😄 Vuelvo ${h}.`,
  (h: string) => `Me tocó descanso ☕ Hablamos ${h}.`,
  (h: string) => `Mucha demanda 🔥 Vuelvo ${h} con todo.`,
  (h: string) => `Recargando cerebro 🧠 Nos vemos ${h}.`,
  (h: string) => `Un ratito y vuelvo 🙏 ${h[0].toUpperCase()}${h.slice(1)}.`,
] as const;

/** El modelo no encontró nada útil en las fuentes (o no es tema de programación competitiva). */
export const SIN_INFO = [
  "Uy, eso no lo tengo en mis notas 🤔 Pregúntame de entrenamiento, estrategia o qué estudiar.",
  "Eso se me escapa 😅 Lo mío es programación competitiva: entrenamiento, ICPC y la SanSi Cup.",
  "No tengo nada sobre eso 🤷 Prueba con algo como “¿qué estudio después de DP?”.",
  "Ahí no te puedo ayudar 🙈 Pero de cómo entrenar, ¡pregúntame lo que quieras!",
  "Eso no está en mis apuntes 📓 Escribe /ayuda y te muestro de qué sé.",
  "Mmm, de eso no sé 🤔 Lo mío es entrenar para la ICPC y la SanSi Cup.",
  "No encontré nada sobre eso 🔍 ¿Probamos con una pregunta de entrenamiento?",
  "Eso queda fuera de mi cancha ⚽ Pregúntame de práctica, estrategia o temas.",
  "Ni idea, la verdad 😅 Pero si es de programación competitiva, ¡dale!",
  "Eso no lo cubren mis notas 📚 Escribe /ayuda para ver ejemplos.",
] as const;

export const elegir = {
  limitePersona: (h: string) => azar(LIMITE_PERSONA)(h),
  limiteGrupo: (h: string) => azar(LIMITE_GRUPO)(h),
  sinCupo: (h: string) => azar(SIN_CUPO)(h),
  sinInfo: () => azar(SIN_INFO),
};
