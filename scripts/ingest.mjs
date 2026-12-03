#!/usr/bin/env node
// Sube el corpus al Worker: une cada chunk con su contexto (corpus/_chunks/contextos/*.jsonl),
// lo manda en tandas de 20 a POST /admin/ingesta y borra lo que ya no existe en local.
//
//   node scripts/ingest.mjs            # todo
//   node scripts/ingest.mjs --solo pachabook,tesis
//   node scripts/ingest.mjs --seco     # solo muestra qué haría
//
// Requiere ADMIN_TOKEN en .dev.vars (el mismo valor que el Secret del Worker).

import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { urlWorker } from "./url.mjs";

const RAIZ = new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const URL_WORKER = urlWorker(!process.argv.includes("--seco"));
const args = process.argv.slice(2);
const seco = args.includes("--seco");
const solo = args.includes("--solo") ? args[args.indexOf("--solo") + 1].split(",") : null;

const devVars = existsSync(join(RAIZ, ".dev.vars")) ? readFileSync(join(RAIZ, ".dev.vars"), "utf8") : "";
const TOKEN = /^ADMIN_TOKEN\s*=\s*"?([^"\r\n]+)"?/m.exec(devVars)?.[1];
if (!TOKEN && !seco) throw new Error("falta ADMIN_TOKEN en .dev.vars");

const leerJsonl = (f) =>
  readFileSync(f, "utf8")
    .split(/\r?\n/)
    .filter((l) => l.trim())
    .map((l) => JSON.parse(l));

// Contextos (de todos los archivos) por id.
const dirCtx = join(RAIZ, "corpus/_chunks/contextos");
const contextos = new Map();
if (existsSync(dirCtx)) for (const f of readdirSync(dirCtx)) if (f.endsWith(".jsonl")) for (const c of leerJsonl(join(dirCtx, f))) contextos.set(c.id, c.contexto);

// Grupos de chunks (los archivos articulos_cabero/resto son solo tandas de trabajo para los contextos).
const grupos = ["pachabook", "tesis", "articulos", "fichas", "eventos", "comunidad"].filter((g) => !solo || solo.includes(g));
// Cabero (2019) es una tesis de emprendimiento institucional: la tesis de Pacha la cita solo por la historia
// del ICPC en Bolivia. Se indexan solo los chunks cuyo contexto dice que tratan de ICPC/OBI.
const caberoRelevante = (ctx) =>
  !!ctx && /ICPC|OBI|olimpiada|concursos? de programaci/i.test(ctx) && !/(no trata|sin|no aborda|no menciona)[^.]{0,20}ICPC|front matter|referencias bibliogr/i.test(ctx);

const chunks = [];
let descartados = 0;
for (const g of grupos) {
  const f = join(RAIZ, `corpus/_chunks/${g}.jsonl`);
  if (!existsSync(f)) continue;
  for (const c of leerJsonl(f)) {
    const contexto = contextos.get(c.id) ?? null;
    if (c.fuente === "cabero2019" && !caberoRelevante(contexto)) {
      descartados++;
      continue;
    }
    // Las fichas ya son resúmenes con encabezado propio: no necesitan contexto.
    if (!contexto && c.tipo !== "libro-ficha" && c.tipo !== "evento" && c.tipo !== "comunidad") console.warn(`  ⚠ sin contexto: ${c.titulo}`);
    chunks.push({ ...c, contexto });
  }
}

async function api(ruta, body) {
  const res = await fetch(`${URL_WORKER}${ruta}`, {
    method: body ? "POST" : "GET",
    headers: { authorization: `Bearer ${TOKEN}`, "content-type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`${ruta}: HTTP ${res.status} ${await res.text()}`);
  return res.json();
}

console.log(
  `${chunks.length} chunks (${grupos.join(", ")}), ${chunks.filter((c) => c.contexto).length} con contexto, ${descartados} de Cabero descartados por no tratar de ICPC`,
);
if (seco) process.exit(0);

for (let i = 0; i < chunks.length; i += 20) {
  const tanda = chunks.slice(i, i + 20);
  for (let intento = 1; ; intento++) {
    try {
      await api("/admin/ingesta", { chunks: tanda });
      break;
    } catch (e) {
      if (intento >= 3) throw e;
      console.warn(`  reintento ${intento}: ${e.message}`);
      await new Promise((r) => setTimeout(r, 2000 * intento));
    }
  }
  process.stdout.write(`\r  subidos ${Math.min(i + 20, chunks.length)}/${chunks.length}`);
}
console.log();

// Borrar del índice lo que ya no está en local y guardar la huella del corpus (solo si se subió todo).
if (!solo) {
  const { createHash } = await import("node:crypto");
  const huella = createHash("sha256").update([...chunks.map((c) => c.id + (c.contexto ?? ""))].sort().join("\n")).digest("hex").slice(0, 12);
  await api("/admin/meta", { clave: "corpus", valor: `${chunks.length}ch-${huella}` });
  console.log(`huella del corpus: ${chunks.length}ch-${huella}`);
  const locales = new Set(chunks.map((c) => c.id));
  const { ids } = await api("/admin/ids");
  const sobran = ids.filter((id) => !locales.has(id));
  for (let i = 0; i < sobran.length; i += 100) await api("/admin/borrar", { ids: sobran.slice(i, i + 100) });
  console.log(`borrados ${sobran.length} chunks que ya no existen en local`);
}
