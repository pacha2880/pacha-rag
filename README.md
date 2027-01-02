# pacha-rag

Question-answering coach for `@pacha_coach_bot`, connected through pacha-hub.

## Puesta en marcha

Worker de Cloudflare con D1, Durable Object, Vectorize (`pacha-rag` y `pacha-charla`), Workers AI y R2 (`pacha-rag-logs`). Diseño y decisiones: [`docs/PLAN.md`](docs/PLAN.md). Fuentes del corpus y qué queda fuera del repo: [`corpus/FUENTES.md`](corpus/FUENTES.md).

```bash
npm install
npm test
npx wrangler deploy
```

Secrets (`npx wrangler secret put …`): `HUB_HMAC_SECRET` (el secreto HMAC del cliente pacha-rag en el hub), `GROQ_API_KEY`, `ANTHROPIC_API_KEY`, `ADMIN_TOKEN` (para `/admin/*` y los scripts) y `DUENO_TELEGRAM_ID` (user id de Telegram del dueño, sin cupo por persona).

Los scripts (`ingest`, `evaluar`, `exportar`, `charla`) leen de `.dev.vars` `ADMIN_TOKEN` y `PACHA_RAG_URL` (`https://pacha-rag.<tu-subdominio>.workers.dev`). `npm run evaluar` califica las respuestas del bot con un juez automático y las compara con la línea base; también usa `ANTHROPIC_API_KEY` (ver [`eval/README.md`](eval/README.md)).

La tesis, la encuesta, los artículos y los chunks generados no están en el repo (ver `corpus/README.md`). `scripts/chunk.mjs` los necesita y se detiene si faltan; así `scripts/ingest.mjs`, que borra del índice lo que ya no está en local, nunca corre con un corpus incompleto.

## Pedidos sobre las listas de problemas

«Maestro, dame uno al azar de 1700» no lo contesta este Worker: los datos los tiene pacha-coach. `src/listas.ts` filtra por palabras y le pregunta a Haiku, con una herramienta (`consultar_lista`), qué piden; el resultado se vuelve un comando que se le devuelve al hub:

```json
{"comando": "/azar 1700", "texto": "No encontré tu lista. …"}
```

El hub se lo pasa al dueño del comando como si la persona lo hubiera escrito; `texto` es el respaldo si ese cliente no contesta. Comandos: `/siguiente [todos|nombre]`, `/progreso [todos|nombre]` y `/azar [todos|nombre] [rating]`. Si Haiku no elige la herramienta, falla, no tiene cupo o tarda más de 4 s, el mensaje sigue al camino normal. Sin `ANTHROPIC_API_KEY` esta parte no corre.

`node scripts/evaluar-listas.mjs` mide con Haiku real (alrededor de un centavo de dólar por corrida, lee `ANTHROPIC_API_KEY` de `.dev.vars`) que las preguntas de entrenamiento no usen la herramienta y que los pedidos de `eval/listas.jsonl` den el comando exacto.

## Deploy

Un push a `main` corre tipos y tests y, si pasan, aplica las migraciones de D1 y despliega (`.github/workflows/deploy.yml`; un cambio solo en `.md` no despliega). Para repetirlo sin un commit: `gh workflow run deploy.yml`.

El repo necesita dos secretos de GitHub: `CLOUDFLARE_ACCOUNT_ID` y `CLOUDFLARE_API_TOKEN` (permisos: Workers Scripts y D1 para editar; Workers R2, Vectorize y Account Settings para leer). Los secretos del bot no van ahí: viven en Cloudflare (`npx wrangler secret put …`).

## Licencia

El código es MIT ([`LICENSE`](LICENSE)). El corpus no: cada obra conserva la licencia de su fuente y sus derechos son de sus autores; las fichas de `carvajal2016` son CC BY-NC-SA 4.0. Detalle en [`corpus/FUENTES.md`](corpus/FUENTES.md).

## AI Diligence Statement

In developing pacha-hub, pacha-coach and pacha-rag, the three services behind a Telegram bot for a competitive programming training group, I collaborated extensively with Claude (Anthropic), mainly Claude Opus 5.5, through Claude Code.

The base for this project came from:
- My idea, goals and specifications, drawn from coaching this group
- The PachaBook, my thesis and the sources it cites, which form the knowledge base of the question-answering bot
- contest-generator, my existing problem-list app

Claude assisted with architecture proposals, planning, code, tests, database design, deployment, documentation, message templates and diagrams. I defined the specifications, made the design decisions (including architecture, tone of the messages, schedules and providers), tested the bot in Telegram and reviewed the message phrases. I did not review all of the code line by line; its correctness relies mainly on automated tests, which were also written with AI assistance, and on my testing of the bot's behavior.

The bot itself also uses AI at runtime: Claude Haiku 5.5 (Anthropic) and open-weight models served by Groq and Cloudflare Workers AI write daily messages and answers, which are not reviewed by a person before being sent. They can be wrong.

While AI assistance was instrumental, I maintain full responsibility for this project, its behavior and how it treats the people who use it. This disclosure is made in the spirit of transparency.
