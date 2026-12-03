// Nombre humano de cada fuente, para que el bot cite como un coach ("el consejo 47 del PachaBook",
// "el libro de Halim") y no como un paper ("Liu", "(p. 164)"). Incluye quién es el autor.
import type { Resultado } from "./buscar";

const NOMBRES: Record<string, string> = {
  amraii2007: "el artículo de Amraii sobre estrategias de equipo en la ICPC",
  arefin2006: "el libro Art of Programming Contest de Ahmed Shamsul Arefin, capítulo «Game Plan for a Contest»",
  bloomfield2016: "la guía de estrategia de Bloomfield y Sotomayor, dos coaches con equipos en 14 finales mundiales",
  cabero2019: "la tesis doctoral de Cabero sobre cómo nació la ICPC en Bolivia",
  colingalen2022: "un resumen del video de ColinGalen sobre la intuición para resolver problemas",
  ebtech2019: "un resumen del blog de EbTech en Codeforces sobre cómo interpretar el rating",
  ernst1996: "el artículo de Ernst, Moelands y Pieterse, «Teamwork in Programming Contests: 3×1=4»",
  lazaro2016: "el artículo de Lázaro y otros sobre un marco de entrenamiento en programación competitiva",
  liu2008: "la guía técnica para entrenar equipos ICPC de Rujia Liu, coach y autor chino de libros de concursos",
  manzoor2001: "el artículo de Shahriar Manzoor sobre errores comunes en concursos, juez del UVa y de la ICPC",
  polya1957_resumen: "un resumen de «How to Solve It» de George Pólya, el clásico sobre cómo resolver problemas",
  revilla2008: "el artículo de Revilla, Manzoor y Liu sobre la experiencia del juez en línea UVa",
  soullless2025: "el libro «You might break – and that's okay» de Anri (soullless), sobre mentalidad y burnout en programación competitiva",
  trotman2008: "el estudio de Trotman y Handley sobre estrategias de equipo en concursos",
  halim2020a: "el libro Competitive Programming 4 de Steven Halim y otros (libro 1)",
  halim2020b: "el libro Competitive Programming 4 de Steven Halim y otros (libro 2)",
  laaksonen2020: "el Competitive Programmer's Handbook de Antti Laaksonen",
  carvajal2016: "el libro «Introducción en C++ a la Programación Competitiva» del capítulo ICPC de la UMSA (Carvajal y otros)",
  hammack2020: "el libro Book of Proof de Richard Hammack, sobre demostraciones",
  sansicup2026: "la información de la SanSi Cup 2026",
};

/** "el consejo 47 del PachaBook", "la tesis de Pacha, sección 4.3.1", "el libro de Halim, cap. 3, pp. 100-120". */
export function etiquetaFuente(r: Pick<Resultado, "fuente" | "tipo" | "ref">): string {
  if (r.fuente === "pachabook") {
    const d = r.ref.replace(/^PachaBook,\s*/, "");
    return /^consejo \d+/.test(d) ? `el ${d} del PachaBook de Pacha` : `el PachaBook de Pacha, parte «${d}»`;
  }
  if (r.fuente === "tesis") {
    const d = r.ref.replace(/^pacha-tesis \(2025\),?\s*/, "");
    return `la tesis de Pacha${d ? `, sección ${d}` : ""}`;
  }
  if (r.tipo === "comunidad") {
    const autor = /^blog de (\S+)/.exec(r.ref)?.[1] ?? "alguien";
    return `un blog muy votado de Codeforces escrito por ${autor} (experiencia de la comunidad, no de Pacha)`;
  }
  const nombre = NOMBRES[r.fuente];
  if (!nombre) return r.ref;
  // Para libros, el detalle (capítulo y páginas) va después del nombre.
  if (r.tipo === "libro-ficha") {
    // Cuántas piezas del ref (separadas por coma) son el nombre del libro: el resto es capítulo y páginas.
    const piezas = r.fuente.startsWith("halim") ? 3 : r.fuente === "carvajal2016" ? 2 : 1;
    const detalle = r.ref.split(/,\s*/).slice(piezas).join(", ");
    return detalle ? `${nombre}, ${detalle}` : nombre;
  }
  return nombre;
}
