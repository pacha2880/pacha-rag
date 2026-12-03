// Banco de respuestas de charla con la voz de Maestro (charla/banco.json). Cero tokens de Groq.
import banco from "../../charla/banco.json";

type Categoria = { respuestas: string[]; ejemplos: string[] };
export const BANCO = (banco as { categorias: Record<string, Categoria> }).categorias;

/** Línea de ayuda para el mensaje de crisis. Pacha la confirma; mientras, una indicación general. */
export const LINEA_AYUDA = "la línea de emergencias de tu país";
/** Final de la SanSi Cup 2026 (sábado 19-dic, Cochabamba, UTC-4). */
const FINAL_SANSI = Date.UTC(2026, 11, 19, 4, 0, 0);

export type Variables = { nombre: string | null; ahora?: number; grupo?: boolean };

/** Respuestas en plural ("¡Hola a todos!"): solo en grupos. */
const PLURAL = /(?<![\p{L}])(a todos|todas y todos|hola, equipo|gente|al grupo|qui[eé]n (arranca|empieza)|pregunten|quieren|cu[ií]dense|descansen)(?![\p{L}])/iu;

/** Días que faltan para la final (null si ya pasó o es hoy). */
export function diasSansi(ahora = Date.now()): number | null {
  const d = Math.ceil((FINAL_SANSI - ahora) / 86_400_000);
  return d >= 1 ? d : null;
}

/** Índices de respuestas usables con las variables que hay (sin nombre no se usan las que lo piden, etc.). */
export function usables(categoria: string, v: Variables): number[] {
  const rs = BANCO[categoria]?.respuestas ?? [];
  const dias = diasSansi(v.ahora);
  return rs
    .map((r, i) => [r, i] as const)
    .filter(([r]) => (v.nombre || !r.includes("{nombre}")) && (dias !== null || !r.includes("{dias_sansi}")))
    .filter(([r]) => v.grupo || !PLURAL.test(r))
    .map(([, i]) => i);
}

export function rellenar(plantilla: string, v: Variables): string {
  const dias = diasSansi(v.ahora);
  return plantilla
    .replaceAll("{nombre}", v.nombre ?? "")
    .replaceAll("{dias_sansi}", String(dias ?? ""))
    .replaceAll("{linea_ayuda}", LINEA_AYUDA)
    .replace(/\s+([,.!?])/g, "$1")
    .trim();
}

/** Nombre de pila apto para el saludo: corto, sin enlaces ni @ (lo escribe la persona en su perfil). */
export function nombreSeguro(n: string | null | undefined): string | null {
  const x = (n ?? "").replace(/^@/, "").trim().split(/\s+/)[0] ?? "";
  return /^[\p{L}][\p{L}'-]{0,19}$/u.test(x) ? x : null;
}
