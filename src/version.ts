// Versión del bot que se guarda con cada consulta. Subir BOT al "cerrar" una versión
// (antes: `node scripts/exportar.mjs --version <BOT actual> --final`). Ver docs/REGISTRO.md.
import type { Env } from "./index";

export const BOT = "v2"; // v2: charla con personalidad (router + banco), «maestro» en cualquier parte
export const PROMPT = "p14"; // p14: si la frase fija es dudosa contesta Haiku, y en el grupo no se mete cuando «maestro» es otra persona · p13: máximo 120 palabras y nunca la palabra «fuentes» · p12: en el grupo contesta a pedidos y preguntas claras sin fuentes; «dame un problema» = el siguiente · p11: sigue el hilo tras «sí», «no» o «no entendí», y la charla no supone cosas del equipo · p10: Haiku primero; no llamar "Pacha" a quien pregunta ni hablar de "las fuentes" · p9: respuesta parcial en vez de SIN_INFO, «tesis de Pacha», sin PDFs ni números de consejo inventados · p8: etiquetas sin años, frase cálida en temas emocionales · p7: fuentes con nombre humano, sin cifras inventadas, comunidad como complemento, memoria corta · p6: persona «Maestro» + intencion en la reescritura · p1: con 📚 al final · p2: texto plano, corto, sin citas, atribución exacta · p3: SIN_INFO → respuesta pregrabada · p4: solo consejos de coach, sin problemas ni código fuera de las fuentes · p5: línea corta sugiriendo profesional en burnout
export const CHUNKING = "c2"; // c2: artículos a dos columnas reextraídos + fichas de comunidad (Codeforces) · c1: scripts/chunk.mjs: consejo/sección/350 palabras + contexto Haiku + eventos

export type VersionDet = { bot: string; commit: string; prompt: string; chunking: string; corpus: string };

let corpusCache: string | null = null;

/** Huella del corpus subido por el último ingest (tabla meta). Se cachea por isolate. */
export async function versionDet(env: Env): Promise<VersionDet> {
  if (corpusCache === null) {
    const r = await env.DB.prepare(`SELECT valor FROM meta WHERE clave = 'corpus'`).first<{ valor: string }>();
    corpusCache = r?.valor ?? "desconocido";
  }
  return { bot: BOT, commit: env.VERSION_COMMIT ?? "sin-commit", prompt: PROMPT, chunking: CHUNKING, corpus: corpusCache };
}
