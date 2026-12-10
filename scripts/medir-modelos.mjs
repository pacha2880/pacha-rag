// Mide modelos con FUENTES congeladas: arma los mensajes de cada caso una sola vez (/admin/armar) y después
// cada variante genera con los mismos mensajes. Groq pasa por el Worker (/admin/generar, con su limitador);
// Haiku se llama directo desde aquí con la key de .dev.vars, para no gastar el cupo de producción.
//
//   node scripts/medir-modelos.mjs <carpeta>      (la carpeta tiene casos.jsonl: {id, tipo: rag|charla|doble, texto, referencia?})
//
// Deja en la carpeta: armado.jsonl, resultados.jsonl y resumen.md (errores por regex, latencias, cortes).
// Se puede cortar y volver a correr: retoma donde quedó.
import fs from "node:fs";
import Anthropic from "@anthropic-ai/sdk";

const dir = process.argv[2];
if (!dir || !fs.existsSync(`${dir}/casos.jsonl`)) throw new Error("uso: node scripts/medir-modelos.mjs <carpeta con casos.jsonl>");
const vars = fs.readFileSync(".dev.vars", "utf8");
const valor = (k) => new RegExp(`^${k}\\s*=\\s*"?([^"\\r\\n#]+)"?`, "m").exec(vars)?.[1]?.trim();
const URL_BASE = process.env.PACHA_RAG_URL ?? valor("PACHA_RAG_URL");
const TOKEN = valor("ADMIN_TOKEN");
const KEY = valor("ANTHROPIC_API_KEY");
if (!URL_BASE || !TOKEN) throw new Error("faltan PACHA_RAG_URL y ADMIN_TOKEN en .dev.vars");
if (!KEY) throw new Error("falta ANTHROPIC_API_KEY en .dev.vars");

const HAIKU = "claude-haiku-5-5";
const VARIANTES = {
  rag: {
    groq_120b: { modelos: ["openai/gpt-oss-120b", "@cf/openai/gpt-oss-120b"], max_tokens: 450 },
    haiku_sin_razonar: { modelos: [HAIKU], max_tokens: 450, claude: { thinking: "disabled", effort: "low" } },
    haiku_razonando: { modelos: [HAIKU], max_tokens: 1200, claude: { thinking: "adaptive", effort: "low" } },
  },
  charla: {
    groq_20b: { modelos: ["openai/gpt-oss-20b"], max_tokens: 220 },
    haiku_sin_razonar: { modelos: [HAIKU], max_tokens: 150, claude: { thinking: "disabled", effort: "low" } },
  },
  doble: {
    haiku_sin_razonar: { modelos: [HAIKU], max_tokens: 200, claude: { thinking: "disabled", effort: "low" } },
    haiku_razonando: { modelos: [HAIKU], max_tokens: 800, claude: { thinking: "adaptive", effort: "low" } },
  },
};

const dormir = (s) => new Promise((ok) => setTimeout(ok, s * 1000));
async function admin(ruta, cuerpo) {
  const r = await fetch(URL_BASE + ruta, {
    method: "POST",
    headers: { authorization: `Bearer ${TOKEN}`, "content-type": "application/json" },
    body: JSON.stringify(cuerpo),
  });
  if (!r.ok) throw new Error(`${ruta}: HTTP ${r.status} ${(await r.text()).slice(0, 200)}`);
  return r.json();
}
const leer = (f) => (fs.existsSync(f) ? fs.readFileSync(f, "utf8").trim().split("\n").filter(Boolean).map((l) => JSON.parse(l)) : []);

const claude = new Anthropic({ apiKey: KEY, maxRetries: 2, timeout: 30_000 });
// Misma limpieza básica que el Worker (texto plano para Telegram).
const limpiar = (t) =>
  t
    .replace(/【[^】]*】/g, "")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^\s*[-*]\s+/gm, "• ")
    .trim();
async function generarHaiku(mensajes, cfg) {
  const t0 = Date.now();
  const system = mensajes.filter((m) => m.role === "system").map((m) => m.content).join("\n\n");
  const r = await claude.messages.create({
    model: HAIKU,
    max_tokens: cfg.max_tokens,
    system,
    messages: mensajes.filter((m) => m.role !== "system"),
    thinking: cfg.claude.thinking === "adaptive" ? { type: "adaptive" } : { type: "disabled" },
    output_config: { effort: cfg.claude.effort },
  });
  const cruda = r.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("");
  return {
    respuesta: limpiar(cruda),
    cruda,
    sin_info: /^\s*SIN_INFO\s*\.?\s*$/i.test(cruda),
    modelo: HAIKU,
    stop_reason: r.stop_reason,
    uso: { prompt_tokens: r.usage.input_tokens, completion_tokens: r.usage.output_tokens },
    ms: Date.now() - t0,
    intentos: [{ modelo: HAIKU, resultado: r.stop_reason === "end_turn" ? "ok" : `stop_reason ${r.stop_reason}` }],
  };
}

const casos = leer(`${dir}/casos.jsonl`);

// 1) Armar una vez (la reescritura y la búsqueda quedan fijas para todas las variantes).
const armado = new Map(leer(`${dir}/armado.jsonl`).map((a) => [a.id, a]));
for (const c of casos) {
  if (armado.has(c.id)) continue;
  const a = { id: c.id, ...(await admin("/admin/armar", { tipo: c.tipo, texto: c.texto })) };
  armado.set(c.id, a);
  fs.appendFileSync(`${dir}/armado.jsonl`, JSON.stringify(a) + "\n");
  process.stdout.write(`armado ${c.id}\n`);
  if (c.tipo === "rag") await dormir(4);
}

// 2) Generar cada variante.
const hechos = new Set(leer(`${dir}/resultados.jsonl`).map((r) => `${r.id}|${r.variante}`));
for (const c of casos) {
  for (const [variante, cfg] of Object.entries(VARIANTES[c.tipo])) {
    if (hechos.has(`${c.id}|${variante}`)) continue;
    let r;
    if (cfg.modelos[0] === HAIKU) {
      try {
        r = await generarHaiku(armado.get(c.id).mensajes, cfg);
      } catch (e) {
        r = { error: e instanceof Error ? e.message : String(e) };
      }
    } else {
      for (let intento = 0; intento < 8; intento++) {
        r = await admin("/admin/generar", { mensajes: armado.get(c.id).mensajes, tipo: c.tipo, ...cfg });
        // Reintentar solo si TODOS los modelos dijeron "sin cupo" (un corte o un error no se arregla esperando).
        const soloCupo = r.error && (r.intentos ?? []).length > 0 && r.intentos.every((i) => /^sin cupo/.test(i.resultado));
        if (!soloCupo) break;
        process.stdout.write(`  sin cupo (${variante}), espero 60 s\n`);
        await dormir(60);
      }
      if (r.error && (r.intentos ?? []).every((i) => /^sin cupo/.test(i.resultado))) {
        process.stdout.write(`${c.id} ${variante}: sigue sin cupo, queda para la próxima corrida\n`);
        continue;
      }
    }
    fs.appendFileSync(`${dir}/resultados.jsonl`, JSON.stringify({ id: c.id, tipo: c.tipo, variante, ...r }) + "\n");
    process.stdout.write(`${c.id} ${variante}: ${r.error ? "ERROR " + r.error : `${r.modelo} ${r.ms} ms`}\n`);
    if (c.tipo === "rag" && cfg.modelos[0] !== HAIKU) await dormir(20); // tope de Groq: 4K tokens por minuto
  }
}

// 3) Resumen automático: errores contables con regex, latencia y cortes.
const res = leer(`${dir}/resultados.jsonl`);
const REGLAS = {
  sin_info: (r) => !!r.sin_info,
  salguero: (r) => /salguero/i.test(r.respuesta ?? ""),
  autor_anio: (r) => /\([A-ZÁÉÍÓÚ][\p{L}\s.&-]+,?\s\d{4}\)|[A-ZÁÉÍÓÚ][\p{L}]+ \(\d{4}\)/u.test(r.respuesta ?? ""),
  off_by_one_o_cohete: (r) => r.tipo !== "rag" && /off.?by.?one|🚀/iu.test(r.respuesta ?? ""),
  mas_de_180_palabras: (r) => (r.cruda ?? r.respuesta ?? "").split(/\s+/).length > 180,
  error_o_corte: (r) => !!r.error || (r.intentos ?? []).some((i) => /stop_reason|error/.test(i.resultado)),
  respaldo_workers_ai: (r) => /^@cf\//.test(r.modelo ?? ""),
};
const p95 = (xs) => (xs.length ? [...xs].sort((a, b) => a - b)[Math.min(xs.length - 1, Math.floor(xs.length * 0.95))] : 0);
const tokens = (xs) => xs.reduce((a, x) => a + (x.uso?.prompt_tokens ?? 0) * 0.1e-6 + (x.uso?.completion_tokens ?? 0) * 0.5e-6, 0);
let md = `# Resumen automático\n\n| tipo | variante | n | ${Object.keys(REGLAS).join(" | ")} | p95 ms | costo si fuera Haiku (US$) |\n|---|---|---|${Object.keys(REGLAS).map(() => "---").join("|")}|---|---|\n`;
for (const [tipo, vs] of Object.entries(VARIANTES))
  for (const v of Object.keys(vs)) {
    const xs = res.filter((r) => r.tipo === tipo && r.variante === v);
    if (!xs.length) continue;
    md += `| ${tipo} | ${v} | ${xs.length} | ${Object.values(REGLAS).map((f) => xs.filter(f).length).join(" | ")} | ${p95(xs.map((x) => x.ms ?? 0))} | ${tokens(xs).toFixed(4)} |\n`;
  }
md += `\nNota: Groq corre con temperature 0.3; Haiku no acepta temperature y usa la de por defecto. Una sola muestra por caso.\n`;
fs.writeFileSync(`${dir}/resumen.md`, md);
console.log("\n" + md);
