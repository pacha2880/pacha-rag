# pacha-rag: plan

Base de conocimiento (RAG) con mis consejos de programación competitiva (PachaBook), mi tesis y los artículos que cita. Responde a lo que le escriben a `@pacha_coach_bot`, a través de [pacha-hub](https://github.com/pacha2880/pacha-hub).

**Regla de delegación:** Claude hace todo. Yo (Pacha) solo hago lo que Claude no puede o no debe hacer: crear cuentas, pegar API keys, dar archivos que solo yo tengo, juzgar si una respuesta es correcta y probar en Telegram.

**Este es el plan inicial (29-nov-2026) y está cerrado**, también el paso 9 (el repo es público). Cambió desde entonces: la cadena de modelos es Haiku 5.5 → Groq 120b → Groq 20b → Workers AI ([PLAN-haiku.md](PLAN-haiku.md), `src/limites.ts`); en Telegram no hay `/cupo` ni `/ping` (existe `GET /admin/cupo`); el recomendador de problemas LATAM se descartó.

Estado: `[ ]` pendiente · `[~]` en curso · `[x]` hecho

---

## Decisiones tomadas (29-nov-2026)

| Tema | Decisión | Por qué |
|---|---|---|
| Dónde corre | Cloudflare Worker `pacha-rag` | Mismo stack y cuenta que pacha-hub, gratis |
| LLM principal | Groq `openai/gpt-oss-120b` | Modelo de producción en Groq, unos 500 tokens/s, está en el plan gratis y escribe bien en español |
| LLM de respaldo 1 | Groq `openai/gpt-oss-20b` | Groq aplica límites por modelo, así que este modelo suma un cupo propio |
| LLM de respaldo 2 | Workers AI `@cf/openai/gpt-oss-120b` | Mismo modelo que el principal, pagado con los 10 000 Neurons gratis por día de Cloudflare |
| Embeddings | Workers AI `@cf/qwen/qwen3-embedding-0.6b` (1024 dims, coseno) | Multilingüe: busca bien preguntas en español sobre artículos en inglés. Entrada de hasta 4096 tokens y casi gratis (1075 neurons por millón de tokens) |
| Base vectorial | Cloudflare Vectorize, índice `pacha-rag` | El plan gratis da 5 M de dimensiones guardadas, unos 4800 chunks de 1024 dims |
| Contador de límites | Un Durable Object `Presupuesto` | Contador con consistencia fuerte, compartido por todas las peticiones y disponible en el plan gratis |

Descartados: Llama en Groq (ya no está en el plan gratis), Kimi/GLM-5 en Workers AI (necesitan el plan pago).

### Límites oficiales (verificados el 29-nov-2026) y lo que usamos (50 %)

| Proveedor / modelo | Límite real | Nuestro tope |
|---|---|---|
| Groq gpt-oss-120b | 30 RPM · 1000 RPD · 8K TPM · 200K TPD | 15 RPM · 500 RPD · 4K TPM · 100K TPD |
| Groq gpt-oss-20b | igual que arriba, con cupo propio | igual que arriba |
| Workers AI (todo junto) | 10 000 neurons/día (reinicio 00:00 UTC) | 5000 neurons/día |
| Vectorize | 5 M dims guardadas · 30 M dims consultadas/mes | 2.5 M guardadas (unos 2400 chunks) |

Fuentes: [Groq rate limits](https://console.groq.com/docs/rate-limits), [Groq models](https://console.groq.com/docs/models), [Workers AI pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/), [modelos que pasan a pago](https://developers.cloudflare.com/changelog/post/2026-07-28-models-require-workers-paid/), [Vectorize pricing](https://developers.cloudflare.com/vectorize/platform/pricing/).

### Cuánto alcanza (estimado)

Una pregunta gasta unos 3200 tokens: 5 chunks de 400 tokens, más instrucciones y pregunta, más unos 800 de salida contando el razonamiento.

- Groq 120b: 100K/día ÷ 3.2K ≈ **31 preguntas/día**, más o menos 1 por minuto sostenida.
- Groq 20b: otras **≈ 31/día**.
- Workers AI 120b: unos 130 neurons por pregunta → 5000 ÷ 130 ≈ **38/día**.
- **Total: unas 100 preguntas por día usando solo la mitad del cupo gratis.**

### Cómo se reparten las llamadas

Antes de cada llamada al LLM, el Durable Object `Presupuesto` revisa estos topes en orden. Si un modelo no tiene cupo, pasa al siguiente de la cadena.

1. **Por minuto:** 50 % del RPM y del TPM del modelo, con ventana deslizante de 60 s.
2. **Por hora:** como máximo 1/3 del tope diario por hora (subido del 25 % el 30-nov), para que una sola sesión de entrenamiento no gaste el día entero.
3. **Por día:** 50 % del RPD/TPD (Groq) o de los neurons (Workers AI).
4. **Por usuario:** 10 preguntas por hora por persona, para que nadie se coma el cupo del grupo.

Los tokens se reservan antes con una estimación y se ajustan después con el `usage` real que devuelve la API. Si Groq responde 429, el modelo se pausa los `retry-after` segundos. Si ningún modelo tiene cupo, el bot responde algo como: "Me quedé sin cupo por ahora, vuelvo a las HH:MM".

Todos los números viven en un solo archivo, `src/limites.ts`, para cambiarlos sin tocar la lógica.

### Lo que sabemos de pacha-hub (leído del código)

- El hub contesta 200 a Telegram al instante y reenvía en segundo plano (`ctx.waitUntil`). Por eso una respuesta de 3 a 10 s **no** es problema.
- Si pacha-rag responde 5xx o falla la red, el hub **reintenta** hasta 3 veces. pacha-rag tiene que responder siempre 200 cuando ya procesó la pregunta, y descartar `update_id` repetidos para no gastar cupo dos veces.
- Solo se reenvía lo que va dirigido al bot (privado, `/comando`, mención o reply), y solo desde chats que estén en `inbound_routes`. Hoy esos chats son el grupo `-4000000001` y mi chat privado `100000001`, los dos con eco interno.
- **Riesgo:** un Worker que llama a otro `*.workers.dev` de la misma cuenta puede fallar con el error 1042. La solución documentada es activar el flag `global_fetch_strictly_public` en pacha-hub. Se prueba en el paso 1.

---

## Diseño basado en evidencia (investigado el 29-nov)

Qué usamos y de dónde sale:

| Técnica | Evidencia | Cómo la aplicamos |
|---|---|---|
| **Contextual Retrieval** | Anthropic (2024): poner antes de cada chunk 1 o 2 frases de contexto escritas por un LLM bajó los fallos de búsqueda (top-20) de 5.7 % a 3.7 %. Sumando BM25 bajó a 2.9 % (−49 %) y con reranker a 1.9 % (−67 %) | En el ingest, **subagentes Haiku de Claude Code** escriben el contexto de cada chunk. Corre una sola vez y no gasta cupo de Groq |
| **Búsqueda híbrida (embeddings + BM25) con fusión RRF** | Es la recomendación por defecto de la práctica actual. Lo implementó en este mismo stack un ingeniero de Cloudflare (Boris Tane, 2025): Vectorize + **D1 con FTS5** + RRF | Vectorize para significado y FTS5 en D1 para palabras exactas ("Dijkstra", "consejo 34"), combinados con Reciprocal Rank Fusion |
| **Reescritura de consulta** | La usa el mismo diseño de Tane y aparece en SemEval-2026 (RAG multi-turno) | La pregunta se reescribe en español **y en inglés**, porque la mitad del corpus está en inglés. La reescritura la hace gpt-oss-20b, que tiene su propio cupo |
| **Chunking según la estructura** | Las guías coinciden: arreglar el chunking rinde más que cambiar de buscador | 1 consejo = 1 chunk, la tesis por sección y los artículos en trozos de 256 a 512 tokens |
| **Nodos resumen (RAPTOR)** | Sarthi et al. (ICLR 2024): indexar resúmenes jerárquicos de documentos largos mejora las preguntas que piden visión de conjunto (+20 % absoluto en QuALITY) | Las **fichas de coach** son esos nodos resumen. A diferencia de RAPTOR, no indexamos el texto completo de los libros, porque queremos un coach y no un profesor |
| **Prioridad por fuente** | Decisión nuestra (el bot es un coach) | Después de la fusión, se sube el puntaje de PachaBook y tesis frente a artículos y fichas |
| **Reranker** | Aporta el último tramo (de −49 % a −67 %), pero agrega latencia | **Todavía no.** Se agrega solo si la evaluación lo pide. Candidato: `@cf/baai/bge-reranker-base`, casi gratis |
| **Evaluación antes de afinar** | La práctica en tutores RAG educativos es medir contra un set de preguntas y respuestas armado del propio material (p. ej. ChAx: 300 pares de preguntas y respuestas) | El paso 7 se adelanta: el set de preguntas se arma **antes** de afinar y mide recall@5 de la búsqueda y la corrección de la respuesta |

Descartado: **Cloudflare AI Search** (RAG administrado). Hace búsqueda híbrida sola, pero empieza a cobrar el 1-dic-2026 ($0.75 por 1000 consultas), el cupo del plan gratis no está claro y no permite la prioridad por fuente ni las fichas a nuestra manera.

**Datos de LATAM** ([pacha2880/ICPC-latam-datos](https://github.com/pacha2880/ICPC-latam-datos), igual a los datos recolectados para la tesis): sí sirven, pero no como texto. Las tablas `latam_problemas_2017_2024.csv` (78 problemas de 6 regionales con % de resueltos y tags) y `latam_tags.csv` van a una **tabla de D1**. El bot la consulta para **recomendar problemas reales de LATAM por tema y dificultad**, que es una de las funciones previstas del bot entrenador. Falta mapear cada regional a su gym de Codeforces para dar links.

Fuentes: [Anthropic, Contextual Retrieval](https://www.anthropic.com/news/contextual-retrieval) · [Boris Tane, Contextual RAG on Cloudflare Workers](https://boristane.com/blog/cloudflare-contextual-rag/) · [RAPTOR, arXiv 2401.18059](https://arxiv.org/abs/2401.18059) · [SemEval-2026 Task 8, hybrid + query rewriting](https://arxiv.org/pdf/2606.28352) · [Hybrid search for RAG (2026)](https://denser.ai/blog/hybrid-search-for-rag/) · [Cloudflare AI Search GA y precios](https://rohitai.com/blog/cloudflare-ai-search-ga-hybrid-retrieval-pricing) · [ChAx, RAG para educación (ICED25)](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/1F8BA48AD5956A03DF521C8F3BD9FC86/S2732527X25101065a.pdf/chax_a_ragbased_chatbot_for_cax_education.pdf)

---

## Pasos

### Paso 1. Esqueleto conectado al hub `[x]`
**Quién:** Claude (unos 45 min) · **Tú:** escribirle "hola" al bot en privado (1 min)

- Crear el proyecto Worker (TypeScript, wrangler, vitest) y `git init`.
- `POST /hook`: verifica la firma HMAC, rechaza timestamps de más de 5 min, deduplica por `update_id` y responde `{"texto": "pacha-rag vivo ✅"}`.
- Deploy en `https://pacha-rag.<tu-subdominio>.workers.dev`.
- En pacha-hub, `npm run client:add -- pacha-rag --recibe --callback https://pacha-rag.<tu-subdominio>.workers.dev/hook --sin-envio`, y guardar el secreto HMAC como Secret de pacha-rag.
- Mover **solo mi chat privado** a pacha-rag (`inbound_routes.client_id`). El grupo sigue con el eco.
- Si aparece el error 1042, agregar `global_fetch_strictly_public` en pacha-hub y redeploy.

**Listo cuando:** le escribo "hola" al bot en privado y responde "pacha-rag vivo ✅".

Notas / resultado (29-nov):
- Worker desplegado en https://pacha-rag.<tu-subdominio>.workers.dev. Tiene 5 tests: firma válida, firma con otro secreto, replay viejo, `update_id` repetido y mensaje sin texto.
- Cliente `pacha-rag` creado en el hub con `--recibe --sin-envio`. El secreto HMAC pasó directo de `client:add` a `wrangler secret put HUB_HMAC_SECRET`, sin mostrarse.
- Chat privado `100000001` → pacha-rag. Grupo `-4000000001` → sigue con el eco.
- **El 1042 apareció** (como 404 en el log del hub). Se arregló con `"compatibility_flags": ["global_fetch_strictly_public"]` en `pacha-hub/wrangler.jsonc`, con los 26 tests del hub en verde y el hub redeployado. Ese cambio en pacha-hub **todavía no está commiteado**.
- Prueba e2e con un update simulado al webhook del hub: `status = forwarded`. Falta que tú le escribas al bot de verdad.

### Paso 2. API key de Groq `[x]`
**Quién:** Claude crea la cuenta · **Tú:** 2 clics y pegar la key (2 min)

1. ~~Crear la cuenta de Groq~~ (Claude, hecho: cuenta de Google personal, org "Personal").
2. **Tú:** en la pestaña de Chrome abierta en console.groq.com/keys, el diálogo "Create API Key" ya tiene el nombre `pacha-rag`. Pasa la verificación de Cloudflare, pulsa **Submit** y copia la key.
3. **Tú:** en la carpeta `pacha-rag`, correr `npx wrangler secret put GROQ_API_KEY` y pegar la key.

**Listo cuando:** `npx wrangler secret list` muestra `GROQ_API_KEY`. Claude lo verifica.

Notas / resultado (29-nov):
- Hecho: la key está en el Worker (`wrangler secret list` muestra `GROQ_API_KEY`). Falta probarla con una llamada real en el paso 5.
- Al crear la key, Groq respondió "Error creating API Key: No cfToken". Es un anti-bot de Cloudflare (Turnstile), y Claude no debe saltarse un CAPTCHA. Tampoco debe copiar ni pegar API keys. Por eso esos dos clics quedan para ti.

### Paso 3. Juntar el corpus `[x]`
**Quién:** Claude (1 a 2 h) · **Tú:** darme la tesis y los PDF que no se puedan bajar gratis

- PachaBook: bajar los 112 consejos de https://pacha2880.github.io/pachabook/ (o de su repo) a `corpus/pachabook/*.md`, uno por consejo.
- Tesis: pasarla a `corpus/tesis/*.md`, dividida por capítulo. **Tú:** decirme dónde está el archivo.
- Artículos citados: sacar la bibliografía de la tesis a `corpus/fuentes.csv` (título, autores, año, DOI/URL, si es de acceso libre). Bajar los de acceso libre, pidiéndote OK antes de cada tanda. Los de pago quedan en una lista para ti.
- Cada documento guarda su metadato: título, fuente y URL, para que el bot pueda citar.

**Listo cuando:** `corpus/` tiene todo en markdown y `fuentes.csv` dice qué falta.

Notas / resultado (29-nov):
- Se revisaron los 433 archivos de la carpeta de la tesis. Qué se copió y por qué, y qué se dejó fuera: [`corpus/README.md`](../corpus/README.md).
- Copiados: PachaBook (`contenido.tex`), la tesis tal como se presentó (sin imágenes), el resumen, 12 artículos de la bibliografía (texto extraído) y la encuesta agregada.
- Referencias del PachaBook: [`corpus/_trabajo/referencias_pachabook.csv`](../corpus/_trabajo/referencias_pachabook.csv) (12 fuentes, todas presentes salvo el video y los blogs).
- Pendiente: decidir los dudosos (ver Preguntas abiertas).

### Libros técnicos como "fichas de coach" (aprobado a prueba el 29-nov, piloto en curso)

**Problema:** CP4, Laaksonen, Carvajal y *Book of Proof* suman unas 280 mil palabras o más, casi el 80 % del corpus. Indexados tal cual, la búsqueda traería explicaciones de algoritmos y el bot respondería como profesor, no como coach.

**Propuesta:** no indexar el texto. Por cada capítulo se escribe una ficha de unas 300 a 500 palabras con 4 partes:
1. **Mapa de temas:** tema, nivel (inicial, avanzado o experto, igual que en el cap. 4 de la tesis), prerrequisitos, **dónde leerlo** (libro, capítulo y páginas) y qué tan seguido aparece en LATAM, cruzado con el cap. 3 de la tesis.
2. **Señales de reconocimiento:** "si el problema tiene X, piensa en Y". Es el mapa mental de ColinGalen.
3. **Consejos explícitos del autor:** cómo practicar, errores comunes, estrategia de concurso, depuración y mentalidad.
4. **Problemas recomendados** que nombra el libro (UVa, Kattis, CSES).

*Book of Proof* aporta "herramientas de razonamiento": cuándo usar prueba directa, contrapositiva, contradicción o inducción para justificar una idea, como un greedy.

No entran explicaciones de algoritmos, código ni demostraciones. Resultado: unas 5 a 10 mil palabras por libro, menos del 10 % del original. Los chunks llevan `tipo=libro-ficha` y la búsqueda prioriza PachaBook y tesis.

**Quién lo hace:**
- **Libros:** CP4 Libro 1 y Libro 2 en inglés (con texto, reemplazan al CP4 en español escaneado), Laaksonen, Carvajal y *Book of Proof*. Ya no hace falta OCR.
- **Sonnet:** escribe las fichas con [`corpus/fichas/PLANTILLA.md`](../corpus/fichas/PLANTILLA.md), porque separar coaching de enseñanza requiere criterio. Haiku queda para trabajo mecánico (contexto de chunks, ver abajo).
- **Piloto:** 4 fichas en `corpus/fichas/_piloto/` (CP4 cap. 1 y 3, Laaksonen DP, Hammack contradicción). Tú las revisas antes de hacer el resto.

### Paso 4. Indexar `[x]`
**Quién:** Claude (unos 1 h)

- Chunking por estructura: 1 consejo del PachaBook = 1 chunk, la tesis por sección, los artículos en trozos de 256 a 512 tokens y cada ficha entera.
- **Contexto por chunk:** subagentes Haiku escriben 1 o 2 frases que sitúan cada chunk en su documento, guardadas en `corpus/_chunks/*.jsonl`.
- Crear el índice `npx wrangler vectorize create pacha-rag --dimensions=1024 --metric=cosine` (metadata: `fuente`, `tipo`) y una base D1 `pacha-rag` con `chunks`, una tabla virtual FTS5 y `latam_problemas`.
- Script `npm run ingest`: calcula los embeddings con qwen3-embedding sobre el texto de contexto + chunk, y hace upsert con ID estable (hash del chunk) en Vectorize y D1, así reindexar no duplica.
- Revisar que las dimensiones guardadas no pasen de 2.5 M.

**Listo cuando:** una consulta de prueba ("¿cómo practico DP?") devuelve chunks del PachaBook que tienen sentido.

Notas / resultado (29-nov):
- **Fichas de coach:** 85 en total (CP4 libro 1: 14, CP4 libro 2: 22, Laaksonen: 29, Carvajal: 10, Hammack: 1 archivo con 14 capítulos). Las escribieron 4 agentes Sonnet con `corpus/fichas/PLANTILLA.md`.
- **Contexto de chunks:** 4 agentes Haiku escribieron 647 contextos. Comprobé que cada uno nombre su propia fuente: 0 errores.
- **Cabero (2019):** de 113 chunks se indexan solo 32, los que tratan del ICPC y la OBI en Bolivia. El resto es teoría de emprendimiento y el caso del software libre.
- **Cargado:** 655 chunks en D1 (+FTS5) y Vectorize, con 0.67 M de dimensiones (tope nuestro 2.5 M), más 79 problemas LATAM y 59 tags en D1.
- Scripts: `node scripts/chunk.mjs` → `node scripts/ingest.mjs` (con `--seco` para ver sin subir) · `node scripts/cargar_latam.mjs`. Endpoints `/admin/*` protegidos con `ADMIN_TOKEN` (en `.dev.vars`, que está en gitignore).

### Paso 5. Responder con RAG `[~]`
**Quién:** Claude (unos 1 h)

- Reescribir la pregunta en español y en inglés (gpt-oss-20b) → Vectorize top 20 + FTS5 top 20 → RRF → prioridad por fuente → top 5 → prompt en español: "responde como coach, solo con este contexto, cita la fuente, si no está dilo".
- ~~Recomendar problemas LATAM desde `latam_problemas`~~: **descartado (30-nov)**. Regla de Pacha: lo que esté fuera de la base de conocimiento, el bot todavía no lo hace. Solo menciona problemas que aparezcan en sus fuentes (las fichas) y nunca resuelve problemas ni escribe código. Las tablas `latam_*` siguen en D1, pero el bot no las usa.
- Llamar a Groq gpt-oss-120b con `reasoning_effort: "low"` y `max_tokens: 700`, más la cadena de respaldo.
- La respuesta cabe en 4096 caracteres (límite del hub) y termina con las fuentes, por ejemplo "📚 PachaBook #34, Tesis cap. 3".
- `/start` y `/ayuda` explican qué sabe responder el bot.

**Listo cuando:** en mi chat privado, 3 preguntas reales reciben respuestas correctas y con fuente.

Notas / resultado (29-nov):
- Funciona de punta a punta en el chat privado: cualquier texto pasa por la búsqueda híbrida y la respuesta del coach. `/ping`, `/start` y `/ayuda` responden directo.
- Probado con `POST /admin/preguntar`: 1 a 2 s y unos 3 mil tokens por pregunta, como se estimó.
- Ajustes después de las primeras pruebas: como máximo 2 chunks por fuente (el libro de soullless tapaba al PachaBook) y limpieza de los marcadores de cita de gpt-oss (`【4†L1-L7】`).
- **Falta:** que tú pruebes en Telegram, el recomendador de problemas LATAM (la tabla ya está cargada) y los links a los gyms.
- Primera prueba en Telegram (29-nov, 21:57) y ajustes:
  - **Formato:** Telegram mostraba los asteriscos porque el hub responde sin `parse_mode`. Ahora el prompt pide texto plano y `limpiarParaTelegram` quita el markdown que quede.
  - **Largo:** las respuestas tenían 300 palabras o más. Ahora se piden 60 a 120 (tope 180), máximo 4 viñetas y un paso concreto para hoy.
  - **Citas:** se quitó la línea 📚 del final. El bot nombra la fuente dentro de la frase solo cuando importa, y `/fuentes` muestra de dónde salió la última respuesta (guardado en el Durable Object).
  - **SanSi Cup:** el bot la trataba como concurso por equipos y de 5 horas. Se agregó `corpus/eventos/sansicup2026.md` y la coincidencia de entidades (si la pregunta nombra el evento, sus chunks entran siempre).
- **Ojo:** todavía no hay topes de cupo (paso 6). Por ahora solo tu chat privado llega al bot.

### Paso 6. Límite de llamadas y registro de consultas `[x]`
**Quién:** Claude (unos 1 h 30 min con tests)

- Durable Object `Presupuesto` con los 4 topes de arriba y la cadena de respaldo.
- Tests con vitest: llenar el minuto, la hora, el día y el cupo por usuario, simular un 429 y probar "sin cupo".
- Comando `/cupo` (solo para mí): cuánto queda hoy de cada modelo.

**Listo cuando:** pasan los tests y `/cupo` muestra números que cuadran con el dashboard de Groq.

Notas / resultado (29-nov):
- **Presupuesto** en el Durable Object `Estado`, con una fila por llamada en SQLite. Los topes al 50 % están en `src/limites.ts`: Groq 120b y 20b tienen cada uno 15 RPM, 4K TPM, 125/h, 25K tokens/h, 500/día y 100K tokens/día; Workers AI tiene 1250 neurons/h y 5000/día UTC.
- **Reserva y ajuste:** se reserva la estimación de entrada más `max_tokens` (600 para responder, 300 para reescribir) y se ajusta con el `usage` real. Un 429 libera la reserva y pausa el modelo los `retry-after` segundos.
- **Cadena:** 120b → 20b → Workers AI → "Me quedé sin cupo, vuelvo a las HH:MM". La reescritura usa solo el 20b; sin cupo, se busca con la pregunta tal cual. Ya se vio en producción: dos preguntas en el mismo minuto, la segunda la respondió Workers AI.
- **Por persona:** 10 preguntas por hora; Pacha (`100000001`) sin tope. `/cupo` solo para Pacha.
- **Registro:** D1 `consultas` + R2 `pacha-rag-logs`, versionado. Detalle en [`REGISTRO.md`](REGISTRO.md). Cron de respaldo los lunes 06:00 UTC. `/start` avisa que se guardan las preguntas.
- **Tests:** 22 en verde (topes por minuto, hora y día, tokens, ajuste, cancelación, 429, cupos separados por modelo, Workers AI por hora y día UTC, cupo por persona, dueño, cadena con 429 y con caída, sin cupo sin llamar a nadie, hora de Bolivia).
- **Corrección:** la recomendación de vjudge ahora se atribuye a Pacha y no al PachaBook (corpus y prompt `p2`).
- **Ojo:** con 4K TPM, dos preguntas seguidas en el mismo minuto ya pasan al respaldo. Si en el grupo se queda corto, la primera palanca es bajar `max_tokens` o el top-k (hoy 5 chunks, unos 2500 tokens de entrada).

### Paso 7. Evaluar calidad `[x]`
**Quién:** Claude prepara · **Tú:** juzgar (unos 20 min)

- Claude arma 20 preguntas a partir del corpus, con la respuesta esperada y las respuestas del bot, en `eval/preguntas.md`.
- **Tú:** marcar ✅/❌ en cada una. Esto requiere tu criterio de coach.
- Claude ajusta el tamaño de chunk, el top-k o el prompt según los ❌ y repite hasta tener 18 de 20 o más.

Notas / resultado:

- **Ronda 1 (30-nov, `eval/resultados-v1-p5.*`):** 25 preguntas escritas por Sonnet. Calidad aceptable, con fallas por datos inventados de la SanSi Cup.
- **Ronda 2 (2-dic, `docs/MEJORA-respuestas.md`):** 24 preguntas estilo Codeforces con un juez a ciegas. La versión nueva le gana a la anterior 18 a 4. Mejoras: citas con nombre humano, artículos reextraídos, fichas de 20 blogs de Codeforces, memoria corta y prompt p8.

### Paso 8. Encender en el grupo `[x]`
**Quién:** Claude (5 min) · **Tú:** probar en el grupo (2 min)

- Cambiar la ruta del grupo `-4000000001` a pacha-rag.
- **Tú:** mencionar al bot en el grupo con una pregunta.

**Listo cuando:** responde en el grupo y el eco ya no aparece.

Notas / resultado:

&nbsp;

### Paso 9. Publicar y documentar `[ ]`
**Quién:** Claude (unos 20 min, te pide OK antes de crear el repo)

- Repo `pacha2880/pacha-rag` en GitHub (privado o público, lo eliges tú), con un README de cómo reindexar y cómo cambiar límites.
- Actualizar la tabla de clientes en el README de pacha-hub.
- Actualizar Notion (Progreso y Siguiente paso).

Notas / resultado:

&nbsp;

---

## Preguntas abiertas (una a la vez)

1. ~~¿Dónde está la tesis?~~ Resuelto: la versión entregada, en markdown (no está en el repo público).
2. ~~¿Fuente del PachaBook?~~ Resuelto: `../pachabook/contenido.tex`, idéntico al sitio publicado.
3. ~~¿Entran documentos relevantes no citados?~~ Resuelto (29-nov): **no, solo lo citado** en la tesis o el PachaBook. Quedan fuera De Boer, Manzoor *Analyzing Statistics*, Duke y las tesis de la OBI.
4. **¿Busco en la web lo citado que falta?** El handbook de Laaksonen (gratis en cses.fi), los blogs de Codeforces de EbTech y soullless y el video de ColinGalen (transcripción). Halim CP4 es de pago y queda fuera.
5. **Posibles errores en el PachaBook:** el Prólogo dice "complementando al consejo 23", pero el consejo 23 es "participar en la mayor cantidad de competencias". El libro de soullless aparece con dos títulos distintos. "Lui" debería ser "Liu". La tesis dice ColinGalen 2023 y la bibliografía dice 2022.
6. ¿El bot responde solo con el corpus o también puede usar lo que el modelo ya sabe, marcándolo como "fuera de mis notas"?
7. ¿Quién puede usarlo: solo el grupo y yo, o cualquiera que le escriba en privado? Hoy el hub solo acepta chats en la allowlist.
8. ¿Repo público o privado? La tesis y los PDF con copyright no deberían ir en un repo público.
