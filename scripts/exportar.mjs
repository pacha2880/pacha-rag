#!/usr/bin/env node
// Exporta el registro de consultas de una versión a R2.
//   node scripts/exportar.mjs --version v1            → logs/v1-parcial.jsonl (respaldo, se sobrescribe)
//   node scripts/exportar.mjs --version v1 --final    → logs/v1.jsonl (definitivo, nunca se reescribe)
// Al cerrar una versión: exportar con --final y después subir BOT en src/version.ts.
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { urlWorker } from "./url.mjs";

const raiz = fileURLToPath(new URL("..", import.meta.url));
const args = process.argv.slice(2);
const version = args.includes("--version") ? args[args.indexOf("--version") + 1] : null;
if (!/^v\d+$/.test(version ?? "")) throw new Error("uso: node scripts/exportar.mjs --version v<N> [--final]");
const devVars = existsSync(`${raiz}.dev.vars`) ? readFileSync(`${raiz}.dev.vars`, "utf8") : "";
const token = /^ADMIN_TOKEN\s*=\s*"?([^"\r\n]+)"?/m.exec(devVars)?.[1];
if (!token) throw new Error("falta ADMIN_TOKEN en .dev.vars");
const url = urlWorker();

const res = await fetch(`${url}/admin/exportar`, {
  method: "POST",
  headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
  body: JSON.stringify({ version, final: args.includes("--final") }),
});
if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`);
const r = await res.json();
console.log(`✓ ${r.clave}: ${r.filas} consultas`);
