// Arma comparaciones a ciegas para un juez (pares de variantes, orden al azar) y después desciega sus veredictos.
//   node scripts/pares-juez.mjs armar <carpeta>      → juez.jsonl (sin nombres de variante) + clave.json
//   node scripts/pares-juez.mjs contar <carpeta>     → lee veredictos.jsonl y escribe veredicto-resumen.md
import fs from "node:fs";

const [accion, dir] = process.argv.slice(2);
const leer = (f) => fs.readFileSync(f, "utf8").trim().split("\n").filter(Boolean).map((l) => JSON.parse(l));
// Qué se compara contra qué (la primera es la candidata, la segunda la base).
const PARES = [
  ["rag", "haiku_sin_razonar", "groq_120b"],
  ["rag", "haiku_razonando", "haiku_sin_razonar"],
  ["charla", "haiku_sin_razonar", "groq_20b"],
  ["doble", "haiku_razonando", "haiku_sin_razonar"],
];

if (accion === "armar") {
  const casos = new Map(leer(`${dir}/casos.jsonl`).map((c) => [c.id, c]));
  const res = leer(`${dir}/resultados.jsonl`);
  const de = (id, v) => res.find((r) => r.id === id && r.variante === v);
  const juez = [];
  const clave = {};
  let n = 0;
  for (const [tipo, a, b] of PARES)
    for (const c of [...casos.values()].filter((c) => c.tipo === tipo)) {
      const ra = de(c.id, a);
      const rb = de(c.id, b);
      if (!ra || !rb) continue;
      const pid = `p${++n}`;
      const swap = Math.random() < 0.5;
      clave[pid] = { id: c.id, tipo, X: swap ? b : a, Y: swap ? a : b };
      const txt = (r) => (r.error ? `[ERROR: ${r.error}]` : r.respuesta);
      juez.push({ pid, tipo, mensaje: c.texto, referencia: c.referencia ?? null, X: txt(swap ? rb : ra), Y: txt(swap ? ra : rb) });
    }
  fs.writeFileSync(`${dir}/juez.jsonl`, juez.map((j) => JSON.stringify(j)).join("\n") + "\n");
  fs.writeFileSync(`${dir}/clave.json`, JSON.stringify(clave, null, 1));
  console.log(`${juez.length} pares`);
} else if (accion === "contar") {
  const clave = JSON.parse(fs.readFileSync(`${dir}/clave.json`, "utf8"));
  const ver = leer(`${dir}/veredictos.jsonl`);
  const tabla = {};
  for (const v of ver) {
    const k = clave[v.pid];
    if (!k) continue;
    const par = PARES.find(([t, a, b]) => t === k.tipo && [a, b].includes(k.X) && [a, b].includes(k.Y));
    const nombre = `${par[0]}: ${par[1]} vs ${par[2]}`;
    const t = (tabla[nombre] ??= { candidata: 0, base: 0, empate: 0, n: 0, cf_candidata: 0, cf_n: 0 });
    t.n++;
    const ganadora = v.mejor === "empate" ? null : v.mejor === "X" ? k.X : k.Y;
    if (!ganadora) t.empate++;
    else if (ganadora === par[1]) t.candidata++;
    else t.base++;
    if (k.id.startsWith("cf")) {
      t.cf_n++;
      if (ganadora === par[1]) t.cf_candidata++;
    }
  }
  let md = "# Veredicto del juez (desciegado)\n\n| comparación | n | gana candidata | gana base | empate | % candidata | solo Codeforces |\n|---|---|---|---|---|---|---|\n";
  for (const [k, t] of Object.entries(tabla))
    md += `| ${k} | ${t.n} | ${t.candidata} | ${t.base} | ${t.empate} | ${Math.round((100 * t.candidata) / t.n)} % | ${t.cf_n ? `${t.cf_candidata}/${t.cf_n}` : "-"} |\n`;
  fs.writeFileSync(`${dir}/veredicto-resumen.md`, md);
  console.log(md);
}
