# pacha-rag

Question-answering coach for `@pacha_coach_bot`, connected through pacha-hub.

## Puesta en marcha

Worker de Cloudflare con D1, Durable Object, Vectorize (`pacha-rag` y `pacha-charla`), Workers AI y R2 (`pacha-rag-logs`). Diseño y decisiones: [`docs/PLAN.md`](docs/PLAN.md). Fuentes del corpus y qué queda fuera del repo: [`corpus/FUENTES.md`](corpus/FUENTES.md).

```bash
npm install
npm test
npx wrangler deploy
```

Secrets (`npx wrangler secret put …`): `HUB_HMAC_SECRET` (el secreto HMAC del cliente pacha-rag en el hub), `GROQ_API_KEY`, `ADMIN_TOKEN` (para `/admin/*` y los scripts) y `DUENO_TELEGRAM_ID` (user id de Telegram del dueño, sin cupo por persona).

Los scripts (`ingest`, `evaluar`, `exportar`, `charla`) leen de `.dev.vars` `ADMIN_TOKEN` y `PACHA_RAG_URL` (`https://pacha-rag.<tu-subdominio>.workers.dev`).

La tesis, la encuesta, los artículos y los chunks generados no están en el repo (ver `corpus/README.md`). `scripts/chunk.mjs` los necesita y se detiene si faltan; así `scripts/ingest.mjs`, que borra del índice lo que ya no está en local, nunca corre con un corpus incompleto.

## Licencia

El código es MIT ([`LICENSE`](LICENSE)). El corpus no: cada obra conserva la licencia de su fuente y sus derechos son de sus autores; las fichas de `carvajal2016` son CC BY-NC-SA 4.0. Detalle en [`corpus/FUENTES.md`](corpus/FUENTES.md).

## AI Diligence Statement

In developing pacha-hub, pacha-coach and pacha-rag, the three services behind a Telegram bot for a competitive programming training group, I collaborated extensively with Claude (Anthropic), mainly Claude Opus 5.5, through Claude Code.

The base for this project came from:
- My idea, goals and specifications, drawn from coaching this group
- The PachaBook, my thesis and the sources it cites, which form the knowledge base of the question-answering bot
- contest-generator, my existing problem-list app

Claude assisted with architecture proposals, planning, code, tests, database design, deployment, documentation, message templates and diagrams. I defined the specifications, made the design decisions (including architecture, tone of the messages, schedules and providers), tested the bot in Telegram and reviewed the message phrases. I did not review all of the code line by line; its correctness relies mainly on automated tests, which were also written with AI assistance, and on my testing of the bot's behavior.

The bot itself also uses AI at runtime: open-weight models served by Groq and Cloudflare Workers AI write daily messages and answers, which are not reviewed by a person before being sent. They can be wrong.

While AI assistance was instrumental, I maintain full responsibility for this project, its behavior and how it treats the people who use it. This disclosure is made in the spirit of transparency.
