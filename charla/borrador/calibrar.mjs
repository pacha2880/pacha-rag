// Calibra el router semántico: utterances (banco + Microsoft) vs set etiquetado.
import fs from "node:fs";
import { hablaAlMaestro, sinMaestro, normalizar, reglaDura, PIDE_CONSEJO } from "./disparo.mjs";

const S = process.argv[2];
const URL = "http://localhost:8798";
const post = async (p, b) => (await fetch(URL + p, { method: "POST", body: JSON.stringify(b) })).json();

const banco = JSON.parse(fs.readFileSync(`${S}/persona_banco.json`, "utf8")).categorias;
const ms = JSON.parse(fs.readFileSync(`${S}/chitchat.json`, "utf8"));
const MAPA = {
  bot_personal: [0, 2, 4, 8, 9, 11, 12, 13, 14, 18, 19, 20, 23, 24, 29, 30],
  insulto: [3, 28, 36, 39, 40, 41],
  fuera_de_tema: [5, 15, 16, 17, 21, 22, 37],
  quien_eres: [6, 31],
  quien_te_creo: [7],
  halago: [10, 25, 38, 67],
  afecto: [26, 61, 62, 64, 66, 68, 69, 70, 71],
  saludo: [27, 51, 52, 53, 57, 94],
  despedida: [32, 50, 54, 74],
  chiste: [33, 34, 35],
  risa: [43],
  no_entendi: [45, 48, 93],
  confirmacion: [46],
  como_estas: [55, 56, 60],
  animo_bajo: [73, 80, 81, 84],
  crisis: [82],
  aburrido: [75],
  gracias: [88],
};
const POR_MS = Number(process.env.POR_MS ?? 25);

// Utterances por categoría.
const utt = {};
for (const [c, v] of Object.entries(banco)) utt[c] = [...(v.ejemplos ?? [])].map(sinMaestro).filter(Boolean);
if (POR_MS > 0)
  for (const [c, idx] of Object.entries(MAPA))
    for (const i of idx) {
      const p = ms[i].parafrasis;
      const paso = Math.max(1, Math.floor(p.length / POR_MS));
      for (let k = 0; k < p.length && k / paso < POR_MS; k += paso) utt[c].push(p[k]);
    }

const cache = fs.existsSync(`${S}/emb_cache.json`) ? JSON.parse(fs.readFileSync(`${S}/emb_cache.json`, "utf8")) : {};
async function emb(textos) {
  const faltan = [...new Set(textos.filter((t) => !cache[t]))];
  for (let i = 0; i < faltan.length; i += 200) {
    const v = await post("/embed", { textos: faltan.slice(i, i + 200) });
    faltan.slice(i, i + 200).forEach((t, j) => (cache[t] = v[j]));
  }
  fs.writeFileSync(`${S}/emb_cache.json`, JSON.stringify(cache));
  return textos.map((t) => cache[t]);
}
const dot = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * b[i]; return s; };
const norm = (a) => { const n = Math.sqrt(dot(a, a)); return a.map((x) => x / n); };

const cats = Object.keys(utt);
const U = {};
for (const c of cats) U[c] = (await emb(utt[c])).map(norm);
console.log("utterances", Object.fromEntries(cats.map((c) => [c, U[c].length])));

const evalset = fs.readFileSync(`${S}/router_eval.jsonl`, "utf8").trim().split("\n").map((l) => JSON.parse(l));

// 1) Disparo.
let okD = 0; const malD = [];
for (const e of evalset) {
  const r = hablaAlMaestro(e.texto, e.chat_tipo !== "private");
  if (r === e.responde) okD++; else malD.push(`${e.chat_tipo} esp=${e.responde} → ${e.texto}`);
}
console.log(`\nDISPARO ${okD}/${evalset.length}`); malD.forEach((x) => console.log("  ✗", x));

// 2) Categoría.
const casos = evalset.filter((e) => e.responde);
const textos = casos.map((e) => normalizar(sinMaestro(e.texto) || "hola").texto);
const consejo = casos.map((e) => PIDE_CONSEJO.test(sinMaestro(e.texto)));
const duras = casos.map((e) => reglaDura(sinMaestro(e.texto)));
const V = (await emb(textos)).map(norm);
const cc = fs.existsSync(`${S}/corpus_cache.json`) ? JSON.parse(fs.readFileSync(`${S}/corpus_cache.json`, "utf8")) : {};
const faltanC = textos.map((t, i) => [t, i]).filter(([t]) => cc[t] === undefined);
for (let j = 0; j < faltanC.length; j += 30) {
  const lote = faltanC.slice(j, j + 30);
  const r = await post("/corpus", { vectores: lote.map(([, i]) => V[i]) });
  lote.forEach(([t], k) => (cc[t] = r[k]));
  fs.writeFileSync(`${S}/corpus_cache.json`, JSON.stringify(cc));
}
const corpus = textos.map((t) => cc[t]);
const TOPK = 3;
const puntajes = V.map((v) => Object.fromEntries(cats.map((c) => {
  const s = U[c].map((u) => dot(u, v)).sort((a, b) => b - a).slice(0, TOPK);
  return [c, s.reduce((x, y) => x + y, 0) / s.length];
})));

function decidir(p, k, T, D, dura, pide) {
  if (dura) return dura;
  if (pide && k >= (Number(process.env.KC ?? 0.45))) return "pregunta";
  const orden = Object.entries(p).sort((a, b) => b[1] - a[1]);
  const [c, s] = orden[0];
  if (c === "pregunta") return "pregunta";
  if (s < T) return "pregunta";
  if (k - s > D) return "pregunta"; // se parece más al corpus que a la charla
  return c;
}
const res = [];
for (const T of [0.4, 0.45, 0.5, 0.55, 0.6, 0.65]) for (const D of [-0.1, 0, 0.05, 0.1, 9]) {
  let ok = 0, preguntaPerdida = 0, charlaARag = 0, otraCat = 0;
  casos.forEach((e, i) => {
    const d = decidir(puntajes[i], corpus[i], T, D, duras[i], consejo[i]);
    if (d === e.categoria) ok++;
    else if (e.categoria === "pregunta") preguntaPerdida++;
    else if (d === "pregunta") charlaARag++;
    else otraCat++;
  });
  res.push({ T, D, ok, preguntaPerdida, charlaARag, otraCat });
}
res.sort((a, b) => b.ok - a.ok - 2 * (b.preguntaPerdida - a.preguntaPerdida) * 0);
console.log(`\nCATEGORÍA (n=${casos.length}, pregunta=${casos.filter((e) => e.categoria === "pregunta").length})`);
console.table(res.slice(0, 12));

const [T, D] = (process.env.ELEGIR ?? "0.5,0.05").split(",").map(Number);
console.log(`\nErrores con T=${T} D=${D}:`);
casos.forEach((e, i) => {
  const d = decidir(puntajes[i], corpus[i], T, D, duras[i], consejo[i]);
  if (d !== e.categoria) {
    const top = Object.entries(puntajes[i]).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([c, s]) => `${c}:${s.toFixed(2)}`).join(" ");
    console.log(`  esp=${e.categoria} → ${d} [${top} corpus:${corpus[i].toFixed(2)}] ${e.texto}`);
  }
});
