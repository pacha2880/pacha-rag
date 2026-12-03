#!/usr/bin/env node
// Corre eval/preguntas.jsonl contra el bot desplegado (POST /admin/preguntar, que no se guarda en `consultas`)
// y deja eval/resultados-<version>.jsonl + eval/resultados-<version>.md para marcar ✅/❌.
//
//   node scripts/evaluar.mjs [--pausa 40]   (segundos entre preguntas, para no salir del cupo por minuto de Groq)
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { urlWorker } from "./url.mjs";

const raiz = fileURLToPath(new URL("..", import.meta.url));
const args = process.argv.slice(2);
const pausa = Number(args.includes("--pausa") ? args[args.indexOf("--pausa") + 1] : 40) * 1000;
const token = /^ADMIN_TOKEN\s*=\s*"?([^"\r\n]+)"?/m.exec(existsSync(`${raiz}.dev.vars`) ? readFileSync(`${raiz}.dev.vars`, "utf8") : "")?.[1];
if (!token) throw new Error("falta ADMIN_TOKEN en .dev.vars");
const url = urlWorker();

const version = /export const BOT = "(v\d+)"/.exec(readFileSync(`${raiz}src/version.ts`, "utf8"))[1];
const prompt = /export const PROMPT = "(p\d+)"/.exec(readFileSync(`${raiz}src/version.ts`, "utf8"))[1];
const archivo = args.includes("--archivo") ? args[args.indexOf("--archivo") + 1] : "eval/preguntas.jsonl";
const sufijo = args.includes("--nombre") ? `-${args[args.indexOf("--nombre") + 1]}` : "";
// Para no gastar el cupo de Groq de la gente: 120b de Groq y, si no hay cupo, el mismo 120b en Workers AI (sin el 20b).
const modelos = ["openai/gpt-oss-120b", "@cf/openai/gpt-oss-120b"];
const etiqueta = `${version}-${prompt}${sufijo}`;
const preguntas = readFileSync(`${raiz}${archivo}`, "utf8").split(/\r?\n/).filter(Boolean).map((l) => JSON.parse(l));

const resultados = [];
for (const [i, q] of preguntas.entries()) {
  const t0 = Date.now();
  const res = await fetch(`${url}/admin/preguntar`, {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify({ pregunta: q.pregunta, modelos }),
  });
  const r = res.ok ? await res.json() : { respuesta: `ERROR HTTP ${res.status}: ${(await res.text()).slice(0, 200)}`, claves: [], refs: [] };
  const recuperadas = [...new Set(r.claves ?? [])];
  const esperadas = q.fuentes_esperadas ?? [];
  const acierto = esperadas.length ? esperadas.filter((f) => recuperadas.includes(f)).length / esperadas.length : null;
  resultados.push({ ...q, respuesta: r.respuesta, modelo: r.modelo, recuperadas, refs: r.refs, acierto_fuentes: acierto, palabras: r.respuesta.split(/\s+/).length, ms: Date.now() - t0 });
  console.log(`${q.id} ${r.modelo ?? "-"} fuentes ${acierto === null ? "n/a" : Math.round(acierto * 100) + "%"} ${resultados.at(-1).palabras}p`);
  if (i < preguntas.length - 1) await new Promise((s) => setTimeout(s, pausa));
}

writeFileSync(`${raiz}eval/resultados-${etiqueta}.jsonl`, resultados.map((r) => JSON.stringify(r)).join("\n") + "\n");

const conFuentes = resultados.filter((r) => r.acierto_fuentes !== null);
const recall = conFuentes.reduce((a, r) => a + r.acierto_fuentes, 0) / (conFuentes.length || 1);
const md = [
  `# Evaluación ${etiqueta} (${new Date().toISOString().slice(0, 10)})`,
  "",
  "> Fuentes citadas en las respuestas, con fragmentos breves: el PachaBook (Salguero Morales, R. J., 2025, *112 consejos para dominar la ICPC*, https://pacha2880.github.io/pachabook/) y la tesis de Salguero Morales, R. J. (2025), *Estrategias y herramientas para la preparación de equipos en competencias de programación universitarias* (trabajo de grado, Universidad Mayor de San Simón), que no está en este repositorio. El resto de las fuentes está en `corpus/FUENTES.md`.",
  ``,
  `Recall de fuentes (las esperadas que aparecieron entre las 5 recuperadas): **${Math.round(recall * 100)} %** en ${conFuentes.length} preguntas con fuente esperada.`,
  `Largo promedio: ${Math.round(resultados.reduce((a, r) => a + r.palabras, 0) / resultados.length)} palabras.`,
  ``,
  `**Cómo marcar:** en cada pregunta reemplaza \`[ ]\` por \`[✅]\` si la respuesta sirve o por \`[❌]\` si no, y si quieres agrega una nota de por qué.`,
  ``,
  ...resultados.flatMap((r) => [
    `---`,
    ``,
    `## ${r.id} · ${r.categoria}  [ ]`,
    ``,
    `**Pregunta:** ${r.pregunta}`,
    ``,
    `**Respuesta del bot** (${r.modelo ?? "sin modelo"}, ${r.palabras} palabras):`,
    ``,
    r.respuesta.split("\n").map((l) => `> ${l}`).join("\n"),
    ``,
    `**Debe incluir:** ${(r.debe_incluir ?? []).join(" · ")}`,
    ``,
    `**No debe:** ${(r.no_debe ?? []).join(" · ")}`,
    ``,
    `**Fuentes esperadas:** ${(r.fuentes_esperadas ?? []).join(", ") || "ninguna"} · **recuperadas:** ${r.recuperadas.join(", ") || "ninguna"}`,
    ``,
    `**Nota:** `,
    ``,
  ]),
].join("\n");
writeFileSync(`${raiz}eval/resultados-${etiqueta}.md`, md);
console.log(`\nrecall de fuentes ${Math.round(recall * 100)} % → eval/resultados-${etiqueta}.md`);
