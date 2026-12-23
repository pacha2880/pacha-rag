#!/usr/bin/env node
// ¿Haiku distingue un pedido de lista de una pregunta de entrenamiento? Lo llama de verdad, con la misma petición
// que producción (src/listas.ts) y la key de .dev.vars. Cuesta alrededor de un centavo; no toca el bot desplegado.
//
//   node scripts/evaluar-listas.mjs [archivo.jsonl]   # con un archivo, corre solo esos casos
//
// Negativos: mensajes de charla/borrador/eval-router*.jsonl que el bot responde y pasan el filtro (nadie pide su lista).
// Positivos: eval/listas.jsonl, con el comando exacto esperado (null = no debe usar la herramienta). Meta: 0 falsos positivos y ≥ 90 % de comandos exactos.
import { readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { fileURLToPath } from "node:url";
import Anthropic from "@anthropic-ai/sdk";

// Node lee TypeScript solo, pero no completa la extensión de los import de src/ ("./limites" → "./limites.ts").
registerHooks({
  resolve: (e, ctx, sig) => sig(ctx.parentURL?.endsWith(".ts") && /^\.\.?\//.test(e) && !e.endsWith(".ts") ? `${e}.ts` : e, ctx),
});
const { comandoDe, peticion, puedeSerLista, TIMEOUT_MS } = await import("../src/listas.ts");
const { normalizar, sinMaestro } = await import("../src/charla/disparo.ts");

const raiz = fileURLToPath(new URL("..", import.meta.url));
const KEY = /^ANTHROPIC_API_KEY\s*=\s*"?([^"\r\n#]+)"?/m.exec(readFileSync(`${raiz}.dev.vars`, "utf8"))?.[1]?.trim();
if (!KEY) throw new Error("falta ANTHROPIC_API_KEY en .dev.vars");
const leer = (f) => readFileSync(`${raiz}${f}`, "utf8").split(/\r?\n/).filter(Boolean).map((l) => JSON.parse(l));

// La misma limpieza que hace el Worker antes de preguntar.
const preparar = (c) => {
  const completo = sinMaestro(c.texto);
  const { texto } = normalizar(completo);
  return { ...c, limpio: texto, pasa: puedeSerLista(completo, texto) };
};
const archivo = process.argv[2];
const casos = leer(archivo ?? "eval/listas.jsonl").map(preparar);
const responde = (archivo ? [] : ["eval-router", "eval-router-2"]).flatMap((f) => leer(`charla/borrador/${f}.jsonl`)).filter((c) => c.responde).map(preparar)
  .concat(casos.filter((c) => c.comando === null));
const negativos = responde.filter((c) => c.pasa).map((c) => ({ ...c, comando: null }));
const positivos = casos.filter((c) => c.comando !== null);
console.log(`filtro: pasan ${negativos.length} de ${responde.length} mensajes que no piden listas (${((100 * negativos.length) / responde.length).toFixed(1)} %)`);

// Con un poco más de paciencia que producción: aquí se mide si acierta; la latencia se reporta aparte.
const claude = new Anthropic({ apiKey: KEY, maxRetries: 2, timeout: 15_000 });
async function correr(c) {
  if (!c.pasa) return { ...c, salio: null, nota: "no pasa el filtro" };
  const t0 = Date.now();
  try {
    const r = await claude.messages.create(peticion(c.limpio));
    return { ...c, salio: comandoDe(r), nota: r.stop_reason, ms: Date.now() - t0, tin: r.usage.input_tokens, tout: r.usage.output_tokens };
  } catch (e) {
    return { ...c, salio: null, error: true, nota: `ERROR ${e instanceof Error ? e.message : e}` };
  }
}
const cola = [...negativos, ...positivos];
const res = new Array(cola.length);
let i = 0;
await Promise.all(Array.from({ length: 4 }, async () => { while (i < cola.length) { const k = i++; res[k] = await correr(cola[k]); } }));

for (const r of res.filter((r) => r.salio !== r.comando || r.error)) console.log(`✗ ${r.texto}\n    esperado ${r.comando} · salió ${r.salio} (${r.nota})`);
const [neg, pos] = [res.slice(0, negativos.length), res.slice(negativos.length)];
const falsos = neg.filter((r) => r.salio).length;
const exactos = pos.filter((r) => r.salio === r.comando).length;
const errores = res.filter((r) => r.error).length;
const orden = (k, xs = res) => xs.map((r) => r[k]).filter((x) => x !== undefined).sort((a, b) => a - b);
const media = (xs) => Math.round(xs.reduce((a, b) => a + b, 0) / (xs.length || 1));
const [tin, tout, ms] = ["tin", "tout", "ms"].map((k) => orden(k));
console.log(`falsos positivos: ${falsos} de ${neg.length} · comandos exactos: ${exactos} de ${pos.length} (${Math.round((100 * exactos) / pos.length)} %) · errores: ${errores}`);
console.log(`tokens por llamada: entrada ${media(tin)} (${tin[0]}–${tin.at(-1)}) · salida ${media(tout)} (${tout[0]}–${tout.at(-1)}), con herramienta ${media(orden("tout", res.filter((r) => r.salio)))}`);
console.log(`latencia: mediana ${ms[ms.length >> 1]} ms · p95 ${ms[Math.floor(ms.length * 0.95)]} ms · máx ${ms.at(-1)} ms · más de ${TIMEOUT_MS} ms: ${ms.filter((x) => x > TIMEOUT_MS).length}`);
console.log(`costo de esta corrida: US$ ${res.reduce((a, r) => a + (r.tin ?? 0) * 0.1e-6 + (r.tout ?? 0) * 0.5e-6, 0).toFixed(4)}`);
if (falsos || errores || exactos < 0.9 * pos.length) process.exitCode = 1;
