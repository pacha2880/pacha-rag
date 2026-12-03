import fs from "node:fs";
const [dir, out] = process.argv.slice(2);
const pers = ["witty","friendly","professional","caring","enthusiastic"];
const intents = new Map();
for (const p of pers) {
  const t = fs.readFileSync(`${dir}/es_${p}.qna`, "utf8");
  const bloques = t.split(/\n(?=# \? )/).filter(b => b.startsWith("# ? "));
  bloques.forEach((b, i) => {
    const lineas = b.split("\n");
    const titulo = lineas[0].slice(4).trim();
    const paraf = lineas.filter(l => l.startsWith("- ")).map(l => l.slice(2).trim());
    const m = /```markdown\n([\s\S]*?)\n```/.exec(b);
    const resp = m ? m[1].trim() : null;
    const clave = [titulo, ...paraf].sort().join("|");
    // agrupar por conjunto de paráfrasis (idéntico entre personalidades)
    let it = intents.get(clave);
    if (!it) { it = { titulo, parafrasis: paraf, respuestas: {} }; intents.set(clave, it); }
    it.respuestas[p] = resp;
  });
}
const arr = [...intents.values()];
fs.writeFileSync(out, JSON.stringify(arr, null, 1));
console.log("intenciones", arr.length, "parafrasis", arr.reduce((s,x)=>s+x.parafrasis.length,0));
console.log("con 5 personalidades", arr.filter(x=>Object.keys(x.respuestas).length===5).length);
