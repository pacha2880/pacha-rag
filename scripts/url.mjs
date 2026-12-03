// URL del Worker para los scripts: PACHA_RAG_URL del entorno o de .dev.vars
// (p. ej. PACHA_RAG_URL=https://pacha-rag.<tu-subdominio>.workers.dev). No va en el repo.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const RAIZ = new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");

export function urlWorker(requerida = true) {
  const f = join(RAIZ, ".dev.vars");
  const url = process.env.PACHA_RAG_URL ?? /^PACHA_RAG_URL\s*=\s*"?([^"\r\n]+)"?/m.exec(existsSync(f) ? readFileSync(f, "utf8") : "")?.[1];
  if (!url && requerida) throw new Error("falta PACHA_RAG_URL (en el entorno o en .dev.vars)");
  return url?.replace(/\/$/, "");
}
