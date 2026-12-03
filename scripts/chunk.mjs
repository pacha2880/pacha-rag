#!/usr/bin/env node
// Parte el corpus en chunks según su estructura y escribe corpus/_chunks/<grupo>.jsonl.
// Cada chunk: { id, fuente, tipo, titulo, ref, texto, palabras }
//   - fuente: clave de la fuente (pachabook, tesis, amraii2007, halim2020a, ...)
//   - tipo:   consejo | comentario | pachabook-otro | tesis | articulo | libro-ficha
//   - ref:    cómo citarlo ("PachaBook, consejo 34", "pacha-tesis (2025), 3.4.2", "Liu (2008)")
// El contexto de Contextual Retrieval se agrega después (corpus/_chunks/contextos/*.jsonl).
//
//   node scripts/chunk.mjs

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, readdirSync, writeFileSync, existsSync } from "node:fs";
import { basename, join } from "node:path";

const RAIZ = new URL("../corpus/", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const SALIDA = join(RAIZ, "_chunks");
const MAX_PALABRAS = 350; // ~490 tokens: dentro del rango 256-512 recomendado
const SOLAPE = 40;

const palabras = (t) => (t.trim() ? t.trim().split(/\s+/).length : 0);
const idDe = (fuente, texto) => createHash("sha256").update(`${fuente}\n${texto}`).digest("hex").slice(0, 32);
const chunk = (o) => ({ id: idDe(o.fuente, o.texto), ...o, palabras: palabras(o.texto) });

/** Junta párrafos hasta MAX_PALABRAS; un párrafo gigante se corta por palabras con solape. */
function empacar(parrafos, max = MAX_PALABRAS) {
  const out = [];
  let actual = [];
  let n = 0;
  const cerrar = () => {
    if (actual.length) out.push(actual.join("\n\n"));
    actual = [];
    n = 0;
  };
  for (const p of parrafos) {
    const w = palabras(p);
    if (w > max) {
      cerrar();
      const ws = p.split(/\s+/);
      for (let i = 0; i < ws.length; i += max - SOLAPE) out.push(ws.slice(i, i + max).join(" "));
      continue;
    }
    if (n + w > max) cerrar();
    actual.push(p);
    n += w;
  }
  cerrar();
  return out;
}

// ---------- PachaBook (contenido.tex) + encuesta ----------

function limpiarTex(s) {
  return s
    .replace(/(^|[^\\])%.*$/gm, "$1")
    .replace(/\\cite\{([^}]*)\}/g, "[$1]")
    .replace(/\\url\{([^}]*)\}/g, "$1")
    .replace(/\\text(it|bf)\{([^}]*)\}/g, "$2")
    .replace(/\\\(|\\\)/g, "")
    .replace(/\\\\/g, "\n")
    .replace(/\\(pagebreak|newpage|noindent|centering)\b/g, "")
    .replace(/\\begin\{(center|flushright|figure)\}[\s\S]*?\\end\{\1\}/g, (m) => (/includegraphics/.test(m) ? "" : m))
    .replace(/\\(begin|end)\{[^}]*\}(\[[^\]]*\])?/g, "")
    .replace(/\\[a-zA-Z]+\*?(\[[^\]]*\])?\{([^}]*)\}/g, "$2")
    .replace(/^\s*[{}]\s*$/gm, "")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function leerEncuesta() {
  const f = join(RAIZ, "datos/encuesta_practicas.csv");
  const lineas = readFileSync(f, "utf8").trim().split(/\r?\n/);
  const cab = parseCsvLinea(lineas[0]);
  const porNumero = new Map();
  for (const l of lineas.slice(1)) {
    const v = parseCsvLinea(l);
    const r = Object.fromEntries(cab.map((c, i) => [c, v[i]]));
    porNumero.set(Number(r["#"]), r);
  }
  return porNumero;
}

function parseCsvLinea(l) {
  const out = [];
  let cur = "";
  let q = false;
  for (let i = 0; i < l.length; i++) {
    const c = l[i];
    if (q) {
      if (c === '"' && l[i + 1] === '"') (cur += '"'), i++;
      else if (c === '"') q = false;
      else cur += c;
    } else if (c === '"') q = true;
    else if (c === ",") out.push(cur), (cur = "");
    else cur += c;
  }
  out.push(cur);
  return out;
}

function textoEncuesta(r) {
  if (!r) return "";
  const n = (k) => Number(r[k] || 0);
  const total = n("Extremadamente importante") + n("Muy importante") + n("Importante") + n("Poco importante") + n("Nada importante");
  const f = (x) => Number(x).toFixed(2);
  const aplic = [["Iniciales", n("Iniciales")], ["Ambos", n("Ambos")], ["Avanzados", n("Avanzados")]];
  return (
    `Encuesta de la tesis a ${total} competidores expertos de Bolivia: ` +
    `importancia promedio ${f(r["Promedio Importancia"])} de 4 ` +
    `(${n("Extremadamente importante")} extremadamente, ${n("Muy importante")} muy, ${n("Importante")} importante, ` +
    `${n("Poco importante")} poco, ${n("Nada importante")} nada); ` +
    `dificultad de deducción ${f(r["Promedio Dificultad"])} de 3 ` +
    `(${n("Difícil de deducir")} difícil, ${n("Moderadamente deducible")} moderada, ${n("Fácil de deducir")} fácil); ` +
    `aplicable a: ${aplic.map(([k, v]) => `${k} ${v}`).join(", ")} (promedio ${f(r["Promedio Aplicable"])}, 1 = iniciales, 2 = avanzados).`
  );
}

function pachabook() {
  const tex = readFileSync(join(RAIZ, "pachabook/contenido.tex"), "utf8");
  const encuesta = leerEncuesta();
  const out = [];
  let seccion = "";
  let subseccion = "";
  let numero = 0;
  let dentroEnumerate = false;
  let buffer = []; // texto no-consejo del bloque actual
  let consejosBloque = [];

  const volcarComentario = () => {
    const t = limpiarTex(buffer.join("\n"));
    buffer = [];
    if (palabras(t) < 8) return;
    const lugar = subseccion ? `${seccion} › ${subseccion}` : seccion || "Introducción";
    const rango = consejosBloque.length ? ` (consejos ${consejosBloque[0]}-${consejosBloque.at(-1)})` : "";
    const esConsejos = /^\d/.test(seccion) || consejosBloque.length;
    for (const parte of empacar(t.split(/\n\s*\n/))) {
      out.push(
        chunk({
          fuente: "pachabook",
          tipo: esConsejos ? "comentario" : "pachabook-otro",
          titulo: `PachaBook, ${lugar}${rango}`,
          ref: `PachaBook, ${lugar}`,
          texto: parte,
        }),
      );
    }
  };

  let numSeccion = 0;
  for (const linea of tex.split(/\r?\n/)) {
    const sec = /^\\section(\*)?\{([^}]*)\}/.exec(linea.trim());
    const sub = /^\\subsection\{([^}]*)\}/.exec(linea.trim());
    if (sec || sub) {
      volcarComentario();
      consejosBloque = [];
      if (sec) {
        seccion = sec[1] ? sec[2] : `${++numSeccion}. ${sec[2]}`;
        subseccion = "";
        if (/bibliograf/i.test(sec[2])) break;
      } else subseccion = sub[1];
      continue;
    }
    if (/\\begin\{thebibliography\}/.test(linea)) {
      volcarComentario();
      break;
    }
    if (/\\begin\{enumerate\}/.test(linea)) {
      volcarComentario(); // el párrafo introductorio va como comentario propio
      dentroEnumerate = true;
      continue;
    }
    if (/\\end\{enumerate\}/.test(linea)) {
      dentroEnumerate = false;
      continue;
    }
    const item = /^\s*\\item\s+(.*)$/.exec(linea);
    if (dentroEnumerate && item) {
      numero++;
      consejosBloque.push(numero);
      const lugar = subseccion ? `${seccion} › ${subseccion}` : seccion;
      const texto = `Consejo ${numero} (${lugar}): ${limpiarTex(item[1])}\n\n${textoEncuesta(encuesta.get(numero))}`.trim();
      out.push(chunk({ fuente: "pachabook", tipo: "consejo", titulo: `PachaBook, consejo ${numero}`, ref: `PachaBook, consejo ${numero}`, texto, consejo: numero }));
      continue;
    }
    if (/^\s*\\item\s+/.test(linea)) {
      buffer.push(linea.replace(/^\s*\\item\s+/, "- "));
      continue;
    }
    buffer.push(linea);
  }
  volcarComentario();
  if (numero !== 112) throw new Error(`PachaBook: esperaba 112 consejos, encontré ${numero}`);
  return out;
}

// ---------- Tesis (markdown) ----------

function limpiarMd(s) {
  return s
    .replace(/\{#[^}]*\}/g, "")
    .replace(/!\[[^\]]*\]\[[^\]]*\]/g, "")
    .replace(/\*\*|__/g, "")
    .replace(/\\([\\.\-*_#()[\]=&~:])/g, "$1")
    .replace(/[ \t]+$/gm, "")
    .trim();
}

function tesis() {
  const md = readFileSync(join(RAIZ, "tesis/tesis.md"), "utf8");
  const lineas = md.split(/\r?\n/);
  // Se salta todo hasta el capítulo 1 (carátula, índices) y desde el Anexo E (plantilla de consentimiento).
  const ini = lineas.findIndex((l) => /^# \*\*CAP[IÍ]TULO 1/.test(l));
  const out = [];
  const titulos = []; // pila de encabezados [nivel, texto]
  let parrafos = [];

  const volcar = () => {
    const ps = parrafos.map(limpiarMd).filter((p) => palabras(p) > 0);
    parrafos = [];
    if (!ps.length || palabras(ps.join(" ")) < 15) return;
    const ruta = titulos.map(([, t]) => t).join(" › ");
    const ultimo = titulos.at(-1)?.[1] ?? "";
    const cap = /^CAP[IÍ]TULO\s+(\d+)/i.exec(ultimo);
    const anexo = /^ANEXO\s+([A-Z])/i.exec(ultimo);
    const seccion = cap ? `cap. ${cap[1]}` : anexo ? `anexo ${anexo[1]}` : (ultimo.match(/^[\dA-Z]+(\.\d+)*\.?/)?.[0]?.replace(/\.$/, "") ?? "");
    for (const parte of empacar(ps)) {
      out.push(chunk({ fuente: "tesis", tipo: "tesis", titulo: `Tesis: ${ruta}`, ref: `pacha-tesis (2025)${seccion ? `, ${seccion}` : ""}`, texto: parte }));
    }
  };

  for (const linea of lineas.slice(ini)) {
    const h = /^(#{1,6})\s+(.*)$/.exec(linea);
    if (h) {
      const texto = limpiarMd(h[2]);
      if (!texto) continue; // encabezados vacíos de saltos de página
      if (/^ANEXO E/i.test(texto)) break;
      if (/^(Figura|Tabla)\s/i.test(texto)) {
        parrafos.push(texto); // las leyendas de figuras y tablas son contenido
        continue;
      }
      volcar();
      const nivel = h[1].length;
      while (titulos.length && titulos.at(-1)[0] >= nivel) titulos.pop();
      titulos.push([nivel, texto.replace(/\s+/g, " ")]);
      continue;
    }
    if (!linea.trim()) {
      if (parrafos.length && parrafos.at(-1) !== "") parrafos.push("");
      continue;
    }
    if (parrafos.length && parrafos.at(-1) !== "") parrafos[parrafos.length - 1] += " " + linea.trim();
    else {
      if (parrafos.at(-1) === "") parrafos.pop();
      parrafos.push(linea.trim());
    }
  }
  volcar();
  return out.map((c) => ({ ...c, texto: c.texto.replace(/\n{3,}/g, "\n\n") }));
}

// ---------- Artículos (pdftotext -layout) y textos markdown ----------

const REFS = {
  amraii2007: "Amraii (2007), Observations on teamwork strategies in the ACM ICPC",
  arefin2006: "Arefin (2006), Art of Programming Contest, cap. 2",
  bloomfield2016: "Bloomfield & Sotomayor (2016), A Programming Contest Strategy Guide",
  cabero2019: "Cabero Tapia (2019), Institutional entrepreneurs (ICPC en Bolivia)",
  ernst1996: "Ernst, Moelands & Pieterse (1996), Teamwork in Programming Contests: 3×1=4",
  lazaro2016: "Lázaro Carrillo et al. (2016), Marco de trabajo para el entrenamiento en programación competitiva",
  liu2008: "Liu (2008), Training ICPC Teams: A Technical Guide",
  manzoor2001: "Manzoor (2001), Common mistakes in online and real-time contests",
  polya1957_resumen: "Pólya (1957), How to Solve It (resumen)",
  revilla2008: "Revilla, Manzoor & Liu (2008), Competitive Learning in Informatics: The UVa Online Judge Experience",
  soullless2025: "Anri (soullless) (2025), You might break – and that's okay",
  trotman2008: "Trotman & Handley (2008), Programming contest strategy",
  ebtech2019: "EbTech (2019), How to interpret contest ratings (resumen)",
  colingalen2022: "ColinGalen (2022), Unlocking your intuition (resumen del video)",
};

function textoPdf(t) {
  // Une líneas de un mismo párrafo, deshace guiones de corte y quita números de página sueltos.
  return t
    .replace(/\f/g, "\n\n")
    .replace(/^\s*\d{1,4}\s*$/gm, "")
    .replace(/(\w)-\n\s*(\w)/g, "$1$2")
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\s*\n\s*/g, " ").replace(/\s{2,}/g, " ").trim())
    .filter((p) => palabras(p) >= 4);
}

function articulos() {
  const dir = join(RAIZ, "articulos");
  const out = [];
  for (const f of readdirSync(dir).sort()) {
    const clave = basename(f).replace(/\.(txt|md)$/, "");
    const ref = REFS[clave];
    if (!ref) throw new Error(`articulos/${f}: falta su referencia en REFS`);
    let crudo = readFileSync(join(dir, f), "utf8");
    let ps;
    if (f.endsWith(".md")) {
      crudo = crudo.replace(/^---[\s\S]*?---\s*/, "");
      ps = crudo.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
    } else ps = textoPdf(crudo);
    for (const parte of empacar(ps)) out.push(chunk({ fuente: clave, tipo: "articulo", titulo: ref, ref, texto: parte }));
  }
  return out;
}

// ---------- Fichas de coach ----------

function frontmatter(s) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(s);
  const meta = {};
  if (m) for (const l of m[1].split(/\r?\n/)) {
    const kv = /^(\w+):\s*(.*?)\s*(#.*)?$/.exec(l);
    if (kv) meta[kv[1]] = kv[2];
  }
  return { meta, cuerpo: m ? s.slice(m[0].length) : s };
}

function fichas() {
  const dir = join(RAIZ, "fichas");
  const out = [];
  const archivos = [];
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith("_") || e.name === "PLANTILLA.md") continue;
    if (e.isDirectory()) for (const f of readdirSync(join(dir, e.name))) f.endsWith(".md") && archivos.push(join(dir, e.name, f));
    else if (e.name.endsWith(".md")) archivos.push(join(dir, e.name));
  }
  for (const f of archivos.sort()) {
    const { meta, cuerpo } = frontmatter(readFileSync(f, "utf8"));
    const libro = meta.libro ?? meta.clave;
    if (meta.clave === "hammack2020") {
      // Un archivo con una sección ## por capítulo: cada sección es un chunk.
      for (const sec of cuerpo.split(/^(?=## )/m).filter((s) => s.startsWith("## "))) {
        const titulo = sec.split("\n")[0].replace(/^##\s*/, "");
        out.push(chunk({ fuente: "hammack2020", tipo: "libro-ficha", titulo: `${libro}: ${titulo}`, ref: `${libro}, ${titulo}`, texto: sec.trim() }));
      }
      continue;
    }
    const encabezado = [meta.capitulo && `Capítulo: ${meta.capitulo}`, meta.paginas && `Páginas: ${meta.paginas}`, meta.nivel && `Nivel: ${meta.nivel}`, meta.temas && `Temas: ${meta.temas}`]
      .filter(Boolean)
      .join(" · ");
    out.push(
      chunk({
        fuente: (meta.clave ?? "").split("-")[0],
        tipo: "libro-ficha",
        titulo: `${libro}, ${meta.capitulo ?? meta.clave}`,
        ref: `${libro}, ${meta.capitulo ?? ""}${meta.paginas ? `, pp. ${meta.paginas}` : ""}`,
        texto: `${encabezado}\n\n${cuerpo.trim()}`,
        clave: meta.clave,
      }),
    );
  }
  return out;
}

// ---------- Eventos (SanSi Cup, etc.): una sección ## = un chunk ----------

function eventos() {
  const dir = join(RAIZ, "eventos");
  if (!existsSync(dir)) return [];
  const out = [];
  for (const f of readdirSync(dir).filter((f) => f.endsWith(".md")).sort()) {
    const { meta, cuerpo } = frontmatter(readFileSync(join(dir, f), "utf8"));
    for (const sec of cuerpo.split(/^(?=## )/m).filter((s) => s.startsWith("## "))) {
      const titulo = sec.split("\n")[0].replace(/^##\s*/, "");
      out.push(chunk({ fuente: meta.clave, tipo: "evento", titulo, ref: `${meta.titulo} (actualizado ${meta.actualizado})`, texto: sec.trim() }));
    }
  }
  return out;
}

// ---------- Comunidad: fichas resumidas de blogs muy votados de Codeforces (una sección ## = un chunk) ----------
// Fuente secundaria: consejos prácticos de la comunidad. Pesa menos que el PachaBook, la tesis y las fichas.

function comunidad() {
  const dir = join(RAIZ, "comunidad");
  if (!existsSync(dir)) return [];
  const out = [];
  for (const f of readdirSync(dir).filter((f) => f.endsWith(".md")).sort()) {
    const { meta, cuerpo } = frontmatter(readFileSync(join(dir, f), "utf8"));
    const ref = `blog de ${meta.autor} en Codeforces, «${meta.titulo}» (${meta.anio}, ${meta.votos} votos)`;
    for (const sec of cuerpo.split(/^(?=## )/m).filter((s) => s.startsWith("## "))) {
      const titulo = sec.split("\n")[0].replace(/^##\s*/, "");
      out.push(chunk({ fuente: meta.clave, tipo: "comunidad", titulo, ref, texto: sec.trim() }));
    }
  }
  return out;
}

// ---------- main ----------

mkdirSync(SALIDA, { recursive: true });
const grupos = {
  pachabook: pachabook(),
  tesis: tesis(),
  articulos: articulos(),
  fichas: existsSync(join(RAIZ, "fichas")) ? fichas() : [],
  eventos: eventos(),
  comunidad: comunidad(),
};
let total = 0;
let totalPalabras = 0;
for (const [g, cs] of Object.entries(grupos)) {
  const ids = new Set();
  for (const c of cs) {
    if (ids.has(c.id)) throw new Error(`${g}: chunk duplicado ${c.id} (${c.titulo})`);
    ids.add(c.id);
  }
  writeFileSync(join(SALIDA, `${g}.jsonl`), cs.map((c) => JSON.stringify(c)).join("\n") + "\n");
  const w = cs.reduce((a, c) => a + c.palabras, 0);
  const max = cs.reduce((a, c) => Math.max(a, c.palabras), 0);
  console.log(`${g.padEnd(10)} ${String(cs.length).padStart(5)} chunks  ${String(w).padStart(7)} palabras  (máx ${max})`);
  total += cs.length;
  totalPalabras += w;
}
const dims = total * 1024;
console.log(`TOTAL      ${String(total).padStart(5)} chunks  ${String(totalPalabras).padStart(7)} palabras  → ${(dims / 1e6).toFixed(2)} M dims en Vectorize (tope nuestro 2.5 M)`);
