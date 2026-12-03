// Carga los ejemplos del router de charla en Vectorize (índice pacha-charla) vía /admin/charla/cargar.
// Ejemplos = charla/banco.json (propios) + charla/microsoft.json (paráfrasis del dataset de Microsoft, MIT).
// Ids "<categoria>~<n>": el router saca la categoría del id. Borra los ids que ya no existen.
//
//   node scripts/charla.mjs            → carga todo
//   node scripts/charla.mjs --seco     → solo cuenta
//   node scripts/charla.mjs --evaluar charla/borrador/eval-router-2.jsonl  → mide el router desplegado
import fs from "node:fs";
import { urlWorker } from "./url.mjs";

const URL_BASE = urlWorker();
const TOKEN = process.env.ADMIN_TOKEN ?? /^ADMIN_TOKEN\s*=\s*"?([^"\r\n]+)"?/m.exec(fs.readFileSync(".dev.vars", "utf8"))?.[1];
const args = process.argv.slice(2);

async function admin(ruta, cuerpo) {
  for (let intento = 0; ; intento++) {
    const r = await fetch(URL_BASE + ruta, {
      method: "POST",
      headers: { authorization: `Bearer ${TOKEN}`, "content-type": "application/json" },
      body: JSON.stringify(cuerpo),
    });
    if (r.ok) return r.json();
    if (intento >= 3) throw new Error(`${ruta}: ${r.status} ${await r.text()}`);
    await new Promise((ok) => setTimeout(ok, 2000 * (intento + 1)));
  }
}

// Igual que sinMaestro de src/charla/disparo.ts.
const PAL = String.raw`(?<![\p{L}\p{N}])maestro(?![\p{L}\p{N}])`;
const sinMaestro = (t) =>
  t
    .replace(new RegExp(String.raw`[\s,:;]*${PAL}[\s,:;!.]*`, "giu"), " ")
    .replace(/\s+([?!.,])/g, "$1")
    .replace(/,\s*([?!.])/g, "$1")
    .replace(/^[\s,.:;!]+/, "")
    .replace(/\s+/g, " ")
    .trim();

if (args[0] === "--evaluar") {
  const casos = fs.readFileSync(args[1], "utf8").trim().split("\n").map((l) => JSON.parse(l));
  const res = [];
  for (let i = 0; i < casos.length; i += 25) {
    const lote = casos.slice(i, i + 25);
    res.push(...(await admin("/admin/charla/clasificar", { mensajes: lote.map((c) => ({ texto: c.texto, grupo: c.chat_tipo !== "private" })) })));
  }
  let disparo = 0, ok = 0, n = 0, perdidas = 0, aRag = 0, otra = 0;
  const errores = [];
  casos.forEach((c, i) => {
    const r = res[i];
    if (r.responde === c.responde) disparo++;
    else errores.push(`DISPARO esp=${c.responde} (${c.chat_tipo}) ${c.texto}`);
    if (!c.responde || !r.responde) return;
    n++;
    if (r.categoria === c.categoria) return void ok++;
    if (c.categoria === "pregunta") perdidas++;
    else if (r.categoria === "pregunta") aRag++;
    else otra++;
    errores.push(`esp=${c.categoria} → ${r.categoria} (${r.por}) ${JSON.stringify(r.puntajes)} corpus=${r.corpus?.toFixed?.(2)} | ${c.texto}`);
  });
  console.log(`disparo ${disparo}/${casos.length} · categoría ${ok}/${n} (${((100 * ok) / n).toFixed(1)} %)`);
  console.log(`preguntas de coach al banco: ${perdidas} · charla al RAG: ${aRag} · otra categoría: ${otra}`);
  errores.forEach((e) => console.log("  ✗ " + e));
  process.exit(0);
}

const banco = JSON.parse(fs.readFileSync("charla/banco.json", "utf8")).categorias;
const ms = JSON.parse(fs.readFileSync("charla/microsoft.json", "utf8")).categorias;
const items = [];
const vistos = new Set();
for (const fuente of [banco, ms]) {
  for (const [cat, v] of Object.entries(fuente)) {
    const ejemplos = Array.isArray(v) ? v : v.ejemplos ?? [];
    for (const e of ejemplos) {
      const texto = sinMaestro(e) || "hola";
      const clave = `${cat}|${texto.toLowerCase()}`;
      if (vistos.has(clave)) continue;
      vistos.add(clave);
      items.push({ cat, texto });
    }
  }
}
const porCat = {};
for (const it of items) it.id = `${it.cat}~${(porCat[it.cat] = (porCat[it.cat] ?? 0) + 1)}`;
console.log(`${items.length} ejemplos`, porCat);
if (args.includes("--seco")) process.exit(0);

for (let i = 0; i < items.length; i += 100) {
  await admin("/admin/charla/cargar", { items: items.slice(i, i + 100).map(({ id, texto }) => ({ id, texto })) });
  process.stdout.write(`\r${Math.min(i + 100, items.length)}/${items.length}`);
}
console.log();
// Ids viejos: categorías con menos ejemplos que antes o que ya no existen (hasta 300 por categoría).
const previo = fs.existsSync("charla/.cargados.json") ? JSON.parse(fs.readFileSync("charla/.cargados.json", "utf8")) : {};
const sobran = [];
for (const [cat, n] of Object.entries(previo)) for (let k = (porCat[cat] ?? 0) + 1; k <= n; k++) sobran.push(`${cat}~${k}`);
for (let i = 0; i < sobran.length; i += 100) await admin("/admin/charla/borrar", { ids: sobran.slice(i, i + 100) });
fs.writeFileSync("charla/.cargados.json", JSON.stringify(porCat, null, 1));
console.log(`listo; borrados ${sobran.length} ids viejos`);
