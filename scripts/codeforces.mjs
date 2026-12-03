// Descarga blogs de Codeforces sobre entrenamiento (API pública) con sus comentarios más votados.
// Salida: corpus/_trabajo/codeforces/<id>.json (texto plano). No se indexa tal cual: de aquí salen
// fichas de coach resumidas en español (corpus/comunidad/) y preguntas reales para la evaluación.
//
//   node scripts/codeforces.mjs <id> <id> ...      (o sin ids: usa la lista de abajo)
import fs from "node:fs";

const IDS = (process.argv.slice(2).length ? process.argv.slice(2) : fs.readFileSync("corpus/_trabajo/codeforces/ids.txt", "utf8").split(/\s+/))
  .map((x) => x.trim())
  .filter(Boolean);
const DIR = "corpus/_trabajo/codeforces";
const MIN_VOTOS_BLOG = 25;
const MIN_VOTOS_COMENTARIO = 6;
const MAX_COMENTARIOS = 30;

const dormir = (ms) => new Promise((ok) => setTimeout(ok, ms));
const texto = (html) =>
  (html ?? "")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|li|h\d|div)>/gi, "\n")
    .replace(/<li>/gi, "• ")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\$\$\$/g, "")
    .replace(/[ \t]+/g, " ")
    .replace(/\n\s*\n+/g, "\n")
    .trim();

async function api(metodo, id) {
  for (let i = 0; i < 4; i++) {
    const r = await fetch(`https://codeforces.com/api/${metodo}?blogEntryId=${id}`);
    await dormir(2200); // la API pide como máximo 1 llamada cada 2 s
    if (r.ok) {
      const j = await r.json();
      if (j.status === "OK") return j.result;
      throw new Error(`${metodo} ${id}: ${j.comment}`);
    }
  }
  throw new Error(`${metodo} ${id}: sin respuesta`);
}

let ok = 0;
for (const id of IDS) {
  const ruta = `${DIR}/${id}.json`;
  if (fs.existsSync(ruta)) continue;
  try {
    const b = await api("blogEntry.view", id);
    if (b.rating < MIN_VOTOS_BLOG) {
      console.log(`${id}: ${b.rating} votos, se salta`);
      continue;
    }
    const cs = await api("blogEntry.comments", id);
    const comentarios = cs
      .map((c) => ({ autor: c.commentatorHandle, votos: c.rating, texto: texto(c.text) }))
      .filter((c) => c.votos >= MIN_VOTOS_COMENTARIO && c.texto.length >= 60)
      .sort((a, b) => b.votos - a.votos)
      .slice(0, MAX_COMENTARIOS);
    const salida = {
      id: Number(id),
      url: `https://codeforces.com/blog/entry/${id}`,
      titulo: texto(b.title),
      autor: b.authorHandle,
      anio: new Date(b.creationTimeSeconds * 1000).getUTCFullYear(),
      votos: b.rating,
      texto: texto(b.content),
      comentarios,
    };
    fs.writeFileSync(ruta, JSON.stringify(salida, null, 1));
    ok++;
    console.log(`${id}: ${salida.votos} votos, ${comentarios.length} comentarios · ${salida.titulo}`);
  } catch (e) {
    console.log(`${id}: error ${e.message}`);
  }
}
console.log(`listo: ${ok} blogs nuevos`);
