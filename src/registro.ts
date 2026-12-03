// Registro de consultas: D1 (tabla `consultas`, para SQL rápido) + exportación a R2 por versión.
// En R2 no hay un archivo por consulta (R2 no permite agregar al final de un archivo):
//   logs/<version>.jsonl          → se escribe UNA vez al cerrar la versión y no cambia más
//   logs/<version>-parcial.jsonl  → respaldo semanal de la versión en curso (se sobrescribe)
import type { Env } from "./index";
import { BOT, versionDet } from "./version";

export type Consulta = {
  chat_id: number;
  user_id: number | null;
  username: string | null;
  pregunta: string;
  respuesta: string | null;
  modelo: string | null;
  tokens_in: number | null;
  tokens_out: number | null;
  latencia_ms: number;
  error: string | null;
  registro: Record<string, unknown>; // reescrituras, chunks, prompt exacto, respuesta cruda, intentos...
};

export async function guardarConsulta(env: Env, c: Consulta): Promise<void> {
  const v = await versionDet(env);
  await env.DB.prepare(
    `INSERT INTO consultas (version, version_det, chat_id, user_id, username, pregunta, respuesta, modelo,
                            tokens_in, tokens_out, latencia_ms, error, registro)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  )
    .bind(
      v.bot,
      JSON.stringify(v),
      c.chat_id,
      c.user_id,
      c.username,
      c.pregunta,
      c.respuesta,
      c.modelo,
      c.tokens_in,
      c.tokens_out,
      c.latencia_ms,
      c.error,
      JSON.stringify(c.registro),
    )
    .run();
}

/**
 * Exporta todas las filas de una versión a R2 como JSONL.
 * final=true → logs/<v>.jsonl, que NO se sobrescribe nunca (si existe, falla).
 * final=false → logs/<v>-parcial.jsonl (respaldo, se sobrescribe).
 */
export async function exportarVersion(env: Env, version: string, final: boolean) {
  const clave = `logs/${version}${final ? "" : "-parcial"}.jsonl`;
  if (final && (await env.LOGS.head(clave))) throw new Error(`${clave} ya existe: las versiones cerradas no se reescriben`);

  const lineas: string[] = [];
  const PAGINA = 500;
  for (let desde = 0; ; ) {
    const { results } = await env.DB.prepare(`SELECT * FROM consultas WHERE version = ? AND id > ? ORDER BY id LIMIT ?`)
      .bind(version, desde, PAGINA)
      .all<Record<string, unknown> & { id: number; version_det: string; registro: string }>();
    for (const r of results) {
      lineas.push(JSON.stringify({ ...r, version_det: JSON.parse(r.version_det), registro: JSON.parse(r.registro) }));
    }
    if (results.length < PAGINA) break;
    desde = results[results.length - 1].id;
  }
  await env.LOGS.put(clave, lineas.join("\n") + (lineas.length ? "\n" : ""), {
    httpMetadata: { contentType: "application/x-ndjson" },
    customMetadata: { version, final: String(final), filas: String(lineas.length), exportado: new Date().toISOString() },
  });
  return { clave, filas: lineas.length };
}

/** Cron semanal: respaldo de la versión en curso. */
export const exportarParcialActual = (env: Env) => exportarVersion(env, BOT, false);
