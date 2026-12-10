// Sube un secret del Worker leyendo su valor de .dev.vars (que está en .gitignore). Nunca lo imprime.
//   node scripts/secret.mjs ANTHROPIC_API_KEY
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";

const nombre = process.argv[2];
if (!/^[A-Z][A-Z0-9_]*$/.test(nombre ?? "")) throw new Error("uso: node scripts/secret.mjs NOMBRE_DEL_SECRET");
const valor = new RegExp(`^${nombre}\\s*=\\s*"?([^"\\r\\n]*)"?`, "m").exec(readFileSync(".dev.vars", "utf8"))?.[1]?.trim();
if (!valor) {
  console.error(`Falta ${nombre} en .dev.vars: pega el valor después de "${nombre}=" y guarda el archivo.`);
  process.exit(1);
}
const r = spawnSync("npx", ["wrangler", "secret", "put", nombre], { input: valor + "\n", encoding: "utf8", shell: true });
const salida = `${r.stdout ?? ""}${r.stderr ?? ""}`.split(valor).join("***");
console.log(r.status === 0 ? `✓ ${nombre} subido como secret del Worker (${valor.length} caracteres)` : `✗ falló:\n${salida.slice(-600)}`);
process.exit(r.status ?? 1);
