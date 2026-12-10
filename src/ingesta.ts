// Endpoints de administración para cargar el corpus. Protegidos con ADMIN_TOKEN (Secret).
//   POST /admin/ingesta  {chunks: Chunk[]}  → embeddings + upsert en Vectorize y D1 (chunks + FTS5)
//   GET  /admin/ids                          → ids que hay hoy en D1
//   POST /admin/borrar   {ids: string[]}     → borra de Vectorize y D1
import type { Env } from "./index";

export const MODELO_EMBEDDINGS = "@cf/qwen/qwen3-embedding-0.6b";

export type Chunk = {
  id: string;
  fuente: string;
  tipo: string;
  titulo: string;
  ref: string;
  contexto?: string | null;
  texto: string;
  consejo?: number | null;
  palabras: number;
};

/** Lo que se embebe: título + contexto + texto (Contextual Retrieval). */
export const textoParaIndexar = (c: Pick<Chunk, "titulo" | "contexto" | "texto">) =>
  [c.titulo, c.contexto, c.texto].filter(Boolean).join("\n\n");

function autorizado(request: Request, env: Env): boolean {
  const t = request.headers.get("authorization") ?? "";
  return !!env.ADMIN_TOKEN && t === `Bearer ${env.ADMIN_TOKEN}`;
}

export async function manejarAdmin(request: Request, env: Env, ruta: string): Promise<Response> {
  if (!autorizado(request, env)) return new Response("no autorizado", { status: 401 });

  // Prueba sin Telegram (no se guarda en `consultas`, para no mezclar pruebas con uso real).
  if (ruta === "/admin/preguntar" && request.method === "POST") {
    const { pregunta, modelos } = (await request.json()) as { pregunta: string; modelos?: string[] };
    const { preguntar } = await import("./index");
    const r = await preguntar(env, pregunta, null, modelos);
    const reg = r.registro as { reescritura?: unknown; chunks?: { ref: string; fuente: string; puntaje: number }[]; intentos?: unknown };
    return Response.json({
      respuesta: r.respuesta,
      modelo: r.modelo,
      uso: r.uso,
      error: r.error,
      refs: r.refs,
      fuentes: (reg.chunks ?? []).map((c) => `${c.ref} (${c.puntaje.toFixed(4)})`),
      claves: (reg.chunks ?? []).map((c) => c.fuente),
      reescritura: reg.reescritura,
      intentos: reg.intentos,
    });
  }

  // Charla: ejemplos del router semántico (índice pacha-charla, ids "<categoria>~<n>"). Ver scripts/charla.mjs.
  if (ruta === "/admin/charla/cargar" && request.method === "POST") {
    const { items } = (await request.json()) as { items: { id: string; texto: string }[] };
    if (!Array.isArray(items) || !items.length || items.length > 100) return new Response("1 a 100 items", { status: 400 });
    const { embeber } = await import("./charla/router");
    const v = await embeber(env, items.map((i) => i.texto));
    await env.VECTORIZE_CHARLA.upsert(items.map((it, k) => ({ id: it.id, values: v[k] })));
    return Response.json({ cargados: items.length });
  }
  if (ruta === "/admin/charla/borrar" && request.method === "POST") {
    const { ids } = (await request.json()) as { ids: string[] };
    await env.VECTORIZE_CHARLA.deleteByIds(ids);
    return Response.json({ borrados: ids.length });
  }
  // Evaluación del router sin Telegram (no se registra ni gasta Groq).
  if (ruta === "/admin/charla/clasificar" && request.method === "POST") {
    const { mensajes } = (await request.json()) as { mensajes: { texto: string; grupo: boolean }[] };
    const { hablaAlMaestro, normalizar, sinMaestro } = await import("./charla/disparo");
    const { clasificar, top3 } = await import("./charla/router");
    const out = [];
    for (const m of mensajes.slice(0, 50)) {
      if (!hablaAlMaestro(m.texto, m.grupo)) {
        out.push({ responde: false });
        continue;
      }
      const completo = sinMaestro(m.texto);
      const n = normalizar(completo);
      const c = await clasificar(env, completo, n.texto);
      out.push({ responde: true, categoria: c.categoria, por: c.por, saludo: n.saludo, puntajes: top3(c.puntajes), corpus: c.corpus });
    }
    return Response.json(out);
  }

  // Medición de modelos con FUENTES congeladas (scripts/medir-modelos.mjs): primero se arman los mensajes una vez,
  // después cada variante genera con los mismos mensajes. Usa el limitador como todo lo demás; no se registra.
  if (ruta === "/admin/armar" && request.method === "POST") {
    const { tipo, texto, ejemplos } = (await request.json()) as { tipo: "rag" | "charla" | "doble"; texto: string; ejemplos?: string[] };
    if (tipo === "charla") return Response.json({ mensajes: (await import("./charla/conversar")).mensajesCharla(texto) });
    if (tipo === "doble") {
      const { BANCO } = await import("./charla/banco");
      return Response.json({ mensajes: (await import("./charla/conversar")).mensajesDobleSentido(texto, ejemplos ?? BANCO.doble_sentido.respuestas.slice(0, 6)) });
    }
    const { reescribir, buscar } = await import("./buscar");
    const { armarMensajes } = await import("./responder");
    const consultas = await reescribir(env, texto);
    const { resultados } = await buscar(env, texto, 5, consultas);
    return Response.json({ mensajes: armarMensajes(texto, resultados), reescritura: consultas, fuentes: resultados.map((r) => r.ref) });
  }
  if (ruta === "/admin/generar" && request.method === "POST") {
    const { mensajes, modelos, max_tokens, claude, tipo } = (await request.json()) as {
      mensajes: import("./llm").Mensaje[];
      modelos: string[];
      max_tokens?: number;
      claude?: import("./llm").OpcionesClaude;
      tipo?: "rag" | "charla" | "doble";
    };
    const { generar } = await import("./llm");
    const { recortar, esSinInfo } = await import("./responder");
    const { limpiarCharla } = await import("./charla/conversar");
    const t0 = Date.now();
    try {
      const r = await generar(env, mensajes, { modelos, max_tokens, claude });
      const respuesta = tipo === "rag" ? recortar(r.texto) : limpiarCharla(r.texto);
      return Response.json({ respuesta, cruda: r.texto, sin_info: esSinInfo(r.texto), modelo: r.modelo, uso: r.uso, intentos: r.intentos, ms: Date.now() - t0 });
    } catch (e) {
      return Response.json({ error: e instanceof Error ? e.message : String(e), intentos: (e as { intentos?: unknown }).intentos, ms: Date.now() - t0 });
    }
  }

  if (ruta === "/admin/cupo" && request.method === "GET") {
    return Response.json(await env.ESTADO.get(env.ESTADO.idFromName("global")).cupo());
  }

  // Huella del corpus (la escribe scripts/ingest.mjs) → entra en la versión de cada consulta.
  if (ruta === "/admin/meta" && request.method === "POST") {
    const { clave, valor } = (await request.json()) as { clave: string; valor: string };
    if (!/^[a-z_]+$/.test(clave) || typeof valor !== "string") return new Response("clave/valor inválidos", { status: 400 });
    await env.DB.prepare(`INSERT INTO meta (clave, valor) VALUES (?, ?) ON CONFLICT (clave) DO UPDATE SET valor = excluded.valor`)
      .bind(clave, valor)
      .run();
    return Response.json({ ok: true });
  }

  // Exportar una versión del registro a R2 (final = archivo definitivo que no se reescribe).
  if (ruta === "/admin/exportar" && request.method === "POST") {
    const { version, final } = (await request.json()) as { version: string; final?: boolean };
    if (!/^v\d+$/.test(version ?? "")) return new Response("version: v<N>", { status: 400 });
    const { exportarVersion } = await import("./registro");
    try {
      return Response.json(await exportarVersion(env, version, !!final));
    } catch (e) {
      return new Response(e instanceof Error ? e.message : String(e), { status: 409 });
    }
  }

  if (ruta === "/admin/ids" && request.method === "GET") {
    const { results } = await env.DB.prepare(`SELECT id FROM chunks`).all<{ id: string }>();
    return Response.json({ ids: results.map((r) => r.id) });
  }

  if (ruta === "/admin/borrar" && request.method === "POST") {
    const { ids } = (await request.json()) as { ids: string[] };
    if (!Array.isArray(ids) || ids.length > 100) return new Response("ids: array de 1 a 100", { status: 400 });
    await env.VECTORIZE.deleteByIds(ids);
    await env.DB.batch(
      ids.flatMap((id) => [
        env.DB.prepare(`DELETE FROM chunks WHERE id = ?`).bind(id),
        env.DB.prepare(`DELETE FROM chunks_fts WHERE id = ?`).bind(id),
      ]),
    );
    return Response.json({ borrados: ids.length });
  }

  if (ruta === "/admin/ingesta" && request.method === "POST") {
    const { chunks } = (await request.json()) as { chunks: Chunk[] };
    if (!Array.isArray(chunks) || !chunks.length || chunks.length > 20) {
      return new Response("chunks: array de 1 a 20", { status: 400 });
    }
    const emb = (await env.AI.run(MODELO_EMBEDDINGS, { documents: chunks.map(textoParaIndexar) } as never)) as unknown as {
      data: number[][];
    };
    if (!emb?.data || emb.data.length !== chunks.length) throw new Error("embeddings: respuesta inesperada");

    await env.VECTORIZE.upsert(
      chunks.map((c, i) => ({ id: c.id, values: emb.data[i], metadata: { tipo: c.tipo, fuente: c.fuente } })),
    );
    await env.DB.batch(
      chunks.flatMap((c) => [
        env.DB.prepare(
          `INSERT OR REPLACE INTO chunks (id, fuente, tipo, titulo, ref, contexto, texto, consejo, palabras)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        ).bind(c.id, c.fuente, c.tipo, c.titulo, c.ref, c.contexto ?? null, c.texto, c.consejo ?? null, c.palabras),
        env.DB.prepare(`DELETE FROM chunks_fts WHERE id = ?`).bind(c.id),
        env.DB.prepare(`INSERT INTO chunks_fts (id, titulo, contexto, texto) VALUES (?, ?, ?, ?)`).bind(
          c.id,
          c.titulo,
          c.contexto ?? "",
          c.texto,
        ),
      ]),
    );
    return Response.json({ ok: chunks.length, dims: emb.data[0]?.length });
  }

  return new Response("not found", { status: 404 });
}
