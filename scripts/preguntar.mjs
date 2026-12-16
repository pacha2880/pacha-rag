// Prueba rápida contra el bot desplegado (no se registra): node scripts/preguntar.mjs "¿cómo salgo de un estancamiento?"
import fs from "node:fs";

const vars = fs.readFileSync(".dev.vars", "utf8");
const valor = (k) => new RegExp(`^${k}\\s*=\\s*"?([^"\\r\\n#]+)"?`, "m").exec(vars)?.[1]?.trim();
const pregunta = process.argv.slice(2).join(" ");
if (!pregunta) throw new Error('uso: node scripts/preguntar.mjs "pregunta"');
const r = await fetch(`${process.env.PACHA_RAG_URL ?? valor("PACHA_RAG_URL")}/admin/preguntar`, {
  method: "POST",
  headers: { authorization: `Bearer ${valor("ADMIN_TOKEN")}`, "content-type": "application/json" },
  body: JSON.stringify({ pregunta }),
});
const j = await r.json();
console.log(`modelo: ${j.modelo} · intentos: ${JSON.stringify(j.intentos)}\n\n${j.respuesta}`);
