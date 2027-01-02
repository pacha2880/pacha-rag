#!/usr/bin/env node
// Evalúa las respuestas del bot: las preguntas de eval/ contra el prompt desplegado, con Haiku y un juez automático,
// y compara con la línea base (eval/linea-base.json). Unos 8 minutos y US$ 0,90; imprime lo que costó.
//
//   npm run evaluar                          las 49 preguntas; deja eval/resultados-<version>.jsonl y .md
//   npm run evaluar -- --fijar-base          además, esta corrida pasa a ser la línea base
//   npm run evaluar -- --solo q01,cfA03      solo esas (no escribe archivos, salvo con --nombre)
//   npm run evaluar -- --nombre prueba       agrega «-prueba» al nombre de los archivos
//   npm run evaluar -- --control             prueba al juez con una respuesta inútil: casi ninguna debe servir
//   npm run evaluar -- --exigir              termina con error si la nota baja más de MARGEN puntos respecto de la línea base
//
// La reescritura y la búsqueda las hace el Worker desplegado (/admin/armar, no se registra; gasta un poco del cupo del 20b
// de Groq). Haiku se llama desde aquí con el mismo código de src/llm.ts y la key de .dev.vars, para no gastar el cupo de la gente.
// La fecha del prompt queda fija (HOY): si no, las preguntas de la SanSi Cup cambiarían de respuesta correcta cada día.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { registerHooks, stripTypeScriptTypes } from "node:module";
import { fileURLToPath } from "node:url";
import { clienteJuez, JUEZ, juzgar, MODELO_JUEZ } from "./juez.mjs";
import { urlWorker } from "./url.mjs";

// Para usar el código real de src/: completa la extensión de los import y traduce el TypeScript que Node no lee solo.
registerHooks({
  resolve: (e, ctx, sig) => sig(ctx.parentURL?.endsWith(".ts") && /^\.\.?\//.test(e) && !/\.(ts|json)$/.test(e) ? `${e}.ts` : e, ctx),
  load: (u, ctx, sig) =>
    /\/src\/.*\.ts$/.test(u) ? { format: "module", shortCircuit: true, source: stripTypeScriptTypes(readFileSync(fileURLToPath(u), "utf8"), { mode: "transform" }) } : sig(u, ctx),
});
const { BOT, PROMPT } = await import("../src/version.ts");
const { generar } = await import("../src/llm.ts");
const { armarMensajes, esSinInfo, recortar } = await import("../src/responder.ts");
const { limpiarCharla, mensajesCharla } = await import("../src/charla/conversar.ts");
const { MAX_TOKENS_CHARLA, MODELO_HAIKU } = await import("../src/limites.ts");
const { etiquetaFuente } = await import("../src/fuentes.ts");

const HOY = "lunes, 30 de noviembre de 2026"; // después de la última actualización de la SanSi Cup en el corpus y antes de la final
const PAUSA = 8_000; // entre búsquedas: la reescritura usa ~450 tokens del 20b y el tope es 4000 por minuto
// El mismo p14 repetido en 4 preguntas cambió la nota de 2 (2-ene): en 49 preguntas, el azar solo ya mueve unos 5 puntos.
const MARGEN = 10;
const PUNTOS = { sirve: 1, parcial: 0.5, no_sirve: 0 };
const ICONO = { sirve: "✅", parcial: "🟡", no_sirve: "❌" };
const INUTIL = "¡Buena pregunta! Lo importante es practicar mucho y no rendirse. Sigue adelante y verás resultados.";

const raiz = fileURLToPath(new URL("..", import.meta.url));
const args = process.argv.slice(2);
const opcion = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const vars = existsSync(`${raiz}.dev.vars`) ? readFileSync(`${raiz}.dev.vars`, "utf8") : "";
const secreto = (k) => {
  const v = new RegExp(`^${k}\\s*=\\s*"?([^"\\r\\n#]+)"?`, "m").exec(vars)?.[1]?.trim();
  if (!v) throw new Error(`falta ${k} en .dev.vars`);
  return v;
};
const TOKEN = secreto("ADMIN_TOKEN");
const KEY = secreto("ANTHROPIC_API_KEY");
const url = urlWorker();
const control = args.includes("--control");
const solo = opcion("--solo")?.split(",");
const sufijo = opcion("--nombre") ?? (control ? "control" : null);
const etiqueta = `${BOT}-${PROMPT}${sufijo ? `-${sufijo}` : ""}`;
const guardar = !solo || !!sufijo;
if (args.includes("--fijar-base") && (solo || control)) throw new Error("--fijar-base necesita la corrida completa");

const leer = (f) => readFileSync(`${raiz}${f}`, "utf8").split(/\r?\n/).filter(Boolean).map((l) => JSON.parse(l));
const casos = ["eval/preguntas.jsonl", "eval/preguntas-cf.jsonl"]
  .flatMap(leer)
  .map((c) => ({ id: c.id, categoria: c.categoria ?? "codeforces", pregunta: c.pregunta, debe_incluir: c.debe_incluir ?? [c.esperado], no_debe: c.no_debe ?? [], fuentes_esperadas: c.fuentes_esperadas ?? [] }))
  .filter((c) => !solo || solo.includes(c.id));
if (!casos.length) throw new Error("ninguna pregunta con esos ids");

const dormir = (ms) => new Promise((ok) => setTimeout(ok, ms));
async function admin(ruta, cuerpo) {
  for (let intento = 1; ; intento++) {
    try {
      const r = await fetch(url + ruta, { method: "POST", headers: { authorization: `Bearer ${TOKEN}`, "content-type": "application/json" }, body: JSON.stringify(cuerpo), signal: AbortSignal.timeout(60_000) });
      if (!r.ok) throw new Error(`${ruta}: HTTP ${r.status} ${(await r.text()).slice(0, 200)}`);
      return await r.json();
    } catch (e) {
      if (intento === 3) throw e;
      await dormir(5_000 * intento);
    }
  }
}

const fijarFecha = (t) => t.replace(/Hoy es [^.\n]*\./, `Hoy es ${HOY}.`);
const PROMPT_LOCAL = fijarFecha(armarMensajes("", [])[0].content);

// El Worker lleva el cupo en un Durable Object; aquí siempre hay cupo, porque esto no es tráfico de la gente.
const nada = async () => {};
const env = { ANTHROPIC_API_KEY: KEY, ESTADO: { idFromName: () => "eval", get: () => ({ reservar: async () => ({ ok: true, id: "eval" }), ajustar: nada, cancelar: nada, pausar: nada }) } };

async function responder(caso, armado, corpus) {
  // La misma decisión que `preguntar` en src/index.ts.
  const { CORPUS_NO_CHARLA } = await import("../src/charla/router.ts");
  const charla = armado.reescritura.intencion === "charla" && corpus < CORPUS_NO_CHARLA;
  const mensajes = charla ? mensajesCharla(caso.pregunta) : armado.mensajes.map((m) => (m.role === "system" ? { ...m, content: fijarFecha(m.content) } : m));
  for (let intento = 1; ; intento++) {
    const t0 = Date.now();
    try {
      const r = await generar(env, mensajes, { modelos: [MODELO_HAIKU], ...(charla ? { max_tokens: MAX_TOKENS_CHARLA } : {}) });
      const sin_info = !charla && esSinInfo(r.texto);
      // En producción SIN_INFO se cambia por una frase al azar; aquí va una fija, para que el juez vea siempre lo mismo.
      const respuesta = sin_info ? "No tengo ese dato en mis apuntes." : charla ? limpiarCharla(r.texto) : recortar(r.texto);
      return { ruta: charla ? "charla" : "rag", respuesta, sin_info, modelo: r.modelo, ms: Date.now() - t0, uso: r.uso };
    } catch (e) {
      const motivo = (e.intentos ?? []).map((i) => i.resultado).join("; ") || e.message;
      // Un corte por largo no es un fallo de red: en producción esta respuesta la daría el modelo de respaldo.
      if (/stop_reason/.test(motivo) || intento === 4) throw new Error(`Haiku: ${motivo}`);
      await dormir(5_000 * 2 ** intento * (0.5 + Math.random()));
    }
  }
}

// 1) Qué tan parecido al corpus es cada mensaje (decide si «charla» va sin fuentes). No gasta Groq.
const clasificados = [];
for (let i = 0; i < casos.length; i += 25)
  clasificados.push(...(await admin("/admin/charla/clasificar", { mensajes: casos.slice(i, i + 25).map((c) => ({ texto: `maestro, ${c.pregunta}`, grupo: false })) })));

// 2) Búsqueda en producción, respuesta de Haiku y nota del juez.
const juez = clienteJuez(KEY);
const resultados = [];
const errores = [];
const pendientes = [];
for (const [i, caso] of casos.entries()) {
  try {
    const armado = await admin("/admin/armar", { tipo: "rag", texto: caso.pregunta });
    if (fijarFecha(armado.mensajes[0].content) !== PROMPT_LOCAL) throw Object.assign(new Error("el prompt desplegado no es el de esta carpeta: despliega primero o cámbiate a main"), { fatal: true });
    const usuario = armado.mensajes[1].content;
    const contexto = usuario.slice(usuario.indexOf("\n\n") + 2, usuario.lastIndexOf("\n\n---\n\nPREGUNTA: "));
    const des = [...contexto.matchAll(/^\[\d+\] DE: (.*)$/gm)].map((m) => m[1]);
    const recuperadas = caso.fuentes_esperadas.filter((f) => {
      const nombre = f === "pachabook" ? "PachaBook de Pacha" : etiquetaFuente({ fuente: f, tipo: "", ref: f });
      return des.some((d) => d.includes(nombre));
    });
    pendientes.push(
      (async () => {
        const r = control ? { ruta: "control", respuesta: INUTIL, sin_info: false, modelo: "control", ms: 0 } : await responder(caso, armado, clasificados[i].corpus ?? 0);
        const nota = await juzgar(juez, caso, r.respuesta, r.ruta === "charla" ? "" : contexto, HOY);
        resultados.push({
          ...caso, ...r,
          palabras: r.respuesta.split(/\s+/).length,
          refs: [...new Set(armado.fuentes)],
          fuentes_halladas: recuperadas,
          categoria_router: clasificados[i].categoria ?? null,
          ...nota,
          juez: JUEZ,
        });
        console.log(`${ICONO[nota.veredicto]} ${caso.id} ${r.ruta} ${r.respuesta.split(/\s+/).length}p · ${nota.motivo}`);
      })().catch((e) => {
        errores.push({ id: caso.id, error: e.message });
        console.log(`⚠️ ${caso.id} sin nota: ${e.message}`);
      }),
    );
  } catch (e) {
    if (e.fatal) throw e;
    errores.push({ id: caso.id, error: e.message });
    console.log(`⚠️ ${caso.id} sin nota: ${e.message}`);
  }
  if (i < casos.length - 1) await dormir(PAUSA);
}
await Promise.all(pendientes);
if (!resultados.length) throw new Error("ninguna pregunta se pudo calificar");
const orden = new Map(casos.map((c, i) => [c.id, i]));
resultados.sort((a, b) => orden.get(a.id) - orden.get(b.id));

// 3) Resumen y comparación con la línea base.
const nota = (rs) => (100 * rs.reduce((a, r) => a + PUNTOS[r.veredicto], 0)) / (rs.length || 1);
const cuenta = (rs, v) => rs.filter((r) => r.veredicto === v).length;
const mediana = (xs) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];
const conFuentes = resultados.filter((r) => r.fuentes_esperadas.length);
const recall = conFuentes.reduce((a, r) => a + r.fuentes_halladas.length / r.fuentes_esperadas.length, 0) / (conFuentes.length || 1);
const costo = resultados.reduce((a, r) => a + r.costo + (r.uso ? r.uso.prompt_tokens * 0.1e-6 + r.uso.completion_tokens * 0.5e-6 : 0), 0);
const fila = (n, rs) => `| ${n} | ${rs.length} | ${nota(rs).toFixed(0)} | ${cuenta(rs, "sirve")} | ${cuenta(rs, "parcial")} | ${cuenta(rs, "no_sirve")} |`;
const resumen = [
  `| Grupo | Preguntas | Nota (0 a 100) | ✅ sirve | 🟡 parcial | ❌ no sirve |`,
  `|---|---|---|---|---|---|`,
  fila("**Todas**", resultados),
  ...[...new Set(resultados.map((r) => r.categoria))].map((c) => fila(c, resultados.filter((r) => r.categoria === c))),
  ``,
  `- Datos inventados, según el juez: ${resultados.filter((r) => r.inventos.length).length} respuestas. Rompen un «no debe»: ${resultados.filter((r) => r.prohibidos.some((p) => p.violado)).length}.`,
  `- Largo: mediana ${mediana(resultados.map((r) => r.palabras))} palabras; ${resultados.filter((r) => r.palabras > 120).length} pasan de 120. Dicen «las fuentes»: ${resultados.filter((r) => /\b(las|mis) fuentes\b/i.test(r.respuesta)).length}. Sin información: ${resultados.filter((r) => r.sin_info).length}.`,
  ...(conFuentes.length ? [`- Fuentes esperadas que aparecieron entre las recuperadas: ${Math.round(recall * 100)} % (${conFuentes.length} preguntas).`] : []),
  `- Sin nota por un error (no cuentan en la tabla): ${errores.length ? errores.map((e) => `${e.id} (${e.error})`).join(", ") : "ninguna"}.`,
  `- Respondió ${control ? "el control" : MODELO_HAIKU}; calificó ${MODELO_JUEZ} (${JUEZ}). Costo: US$ ${costo.toFixed(2)}.`,
];

const archivoBase = `${raiz}eval/linea-base.json`;
const base = existsSync(archivoBase) ? JSON.parse(readFileSync(archivoBase, "utf8")) : null;
let comparacion = ["Todavía no hay línea base."];
let bajo = false;
if (base) {
  const antes = new Map(leer(base.archivo).map((r) => [r.id, r]));
  // Solo cuentan las preguntas que no cambiaron (ni ellas ni lo que se espera).
  const huella = (r) => JSON.stringify([r.pregunta, r.debe_incluir, r.no_debe]);
  const comunes = resultados.filter((r) => antes.has(r.id) && huella(antes.get(r.id)) === huella(r));
  if (!comunes.length || antes.get(comunes[0].id).juez !== JUEZ) comparacion = [`No se compara con ${base.version}: cambió el juez o no hay preguntas en común.`];
  else {
    const viejos = comunes.map((r) => antes.get(r.id));
    const [n0, n1] = [nota(viejos), nota(comunes)];
    bajo = n0 - n1 > MARGEN;
    const cambio = (signo) => comunes.filter((r) => signo * (PUNTOS[r.veredicto] - PUNTOS[antes.get(r.id).veredicto]) > 0).map((r) => `  - ${r.id}: ${ICONO[antes.get(r.id).veredicto]} → ${ICONO[r.veredicto]} ${r.motivo}`);
    const [mejor, peor] = [cambio(1), cambio(-1)];
    comparacion = [
      `Contra ${base.version} (${base.fecha}), en ${comunes.length} preguntas iguales: **${n0.toFixed(0)} → ${n1.toFixed(0)}**.`,
      ``,
      `- Empeoraron ${peor.length}:`, ...peor,
      `- Mejoraron ${mejor.length}:`, ...mejor,
      ``,
      `Cada pregunta se responde y se califica una sola vez, así que varias cambian sin motivo entre corridas. Con las 49, una diferencia de menos de ${MARGEN} puntos puede ser azar: lee las que empeoraron antes de concluir nada.`,
    ];
  }
}
console.log(`\n${resumen.join("\n")}\n\n${comparacion.join("\n")}`);

if (guardar) {
  const fecha = new Date().toLocaleDateString("sv-SE", { timeZone: "America/La_Paz" });
  const salida = `eval/resultados-${etiqueta}`;
  writeFileSync(`${raiz}${salida}.jsonl`, resultados.map((r) => JSON.stringify(r)).join("\n") + "\n");
  const md = [
    `# Evaluación ${etiqueta} (${fecha})`,
    ``,
    `> Fuentes citadas en las respuestas, con fragmentos breves: el PachaBook (Salguero Morales, R. J., 2025, *112 consejos para dominar la ICPC*, https://pacha2880.github.io/pachabook/) y la tesis de Salguero Morales, R. J. (2025), *Estrategias y herramientas para la preparación de equipos en competencias de programación universitarias* (trabajo de grado, Universidad Mayor de San Simón), que no está en este repositorio. El resto de las fuentes está en \`corpus/FUENTES.md\`.`,
    ``,
    ...resumen,
    ``,
    `## Comparación`,
    ``,
    ...comparacion,
    ``,
    ...resultados.flatMap((r) => [
      `## ${ICONO[r.veredicto]} ${r.id} · ${r.categoria}`,
      ``,
      `**Pregunta:** ${r.pregunta}`,
      ``,
      `**Respuesta** (${r.ruta}, ${r.palabras} palabras):`,
      ``,
      r.respuesta.split("\n").map((l) => `> ${l}`).join("\n"),
      ``,
      `**Juez:** ${r.motivo}`,
      ``,
      ...r.puntos.map((p) => `- ${p.estado}: ${p.punto}`),
      ...r.prohibidos.filter((p) => p.violado).map((p) => `- ❌ rompe «no debe»: ${p.regla}`),
      ...r.inventos.map((x) => `- ⚠️ posible invento: ${x}`),
      ``,
    ]),
  ].join("\n");
  writeFileSync(`${raiz}${salida}.md`, md);
  console.log(`\n→ ${salida}.md`);
  if (args.includes("--fijar-base")) {
    if (errores.length) throw new Error("no se fija la línea base: hay preguntas sin nota");
    writeFileSync(archivoBase, JSON.stringify({ version: etiqueta, fecha, archivo: `${salida}.jsonl` }, null, 2) + "\n");
    console.log(`línea base: ${etiqueta}`);
  }
}
if (args.includes("--exigir") && bajo) process.exitCode = 1;
