# Registro de consultas (D1 + R2, versionado)

Cada pregunta respondida en Telegram queda guardada. El objetivo es mejorar el bot y volver a correr preguntas viejas contra versiones nuevas (paso 7). `/ayuda` avisa a los usuarios que esto pasa. Las pruebas con `/admin/preguntar` **no** se guardan.

## Dónde vive

| Lugar | Qué hay | Para qué |
|---|---|---|
| D1 `pacha-rag`, tabla `consultas` | Una fila por consulta, con campos planos (fecha, chat, usuario, pregunta, respuesta, modelo, tokens, latencia, error, `feedback` vacío, `version`) y una columna `registro` en JSON con todo: reescrituras, chunks recuperados con su texto y puntaje, el prompt exacto, la respuesta cruda y los intentos de la cadena de modelos | SQL rápido, día a día |
| R2 `pacha-rag-logs`, `logs/<v>.jsonl` | Todas las filas de una versión **cerrada**. Se escribe una sola vez y no se reescribe nunca (el Worker se niega si ya existe) | Archivo histórico |
| R2 `pacha-rag-logs`, `logs/<v>-parcial.jsonl` | Respaldo de la versión en curso. Lo sobrescribe el cron de los lunes 06:00 UTC (`scheduled`) | Respaldo de D1 |

En R2 no hay un archivo por consulta porque R2 no permite agregar al final de un archivo.

La fila se escribe con `ctx.waitUntil` **después** de responder, así que no agrega demora.

## Versión

`version` (p. ej. `v1`) es la versión del bot. `version_det` guarda el detalle:

- `bot`: `BOT` en `src/version.ts`.
- `commit`: lo pone `npm run deploy` con `git rev-parse --short HEAD`, más `-sucio` si hay cambios sin commitear en `src/`.
- `prompt` y `chunking`: `PROMPT` y `CHUNKING` en `src/version.ts`. Súbelos al cambiar el prompt o `scripts/chunk.mjs`.
- `corpus`: huella del corpus subido (`<n>ch-<hash>`). La escribe `npm run ingest` en la tabla `meta`.

Si en una versión nueva cambia lo que se guarda en `registro`, solo cambia el JSON de las consultas nuevas. Las columnas planas no se tocan.

## Cerrar una versión

`<actual>` es el valor de `BOT` en `src/version.ts`.

1. `node scripts/exportar.mjs --version <actual> --final` deja `logs/<actual>.jsonl` definitivo en R2.
2. Subir `BOT` a la siguiente versión en `src/version.ts` (y `PROMPT`/`CHUNKING` si corresponde).
3. `npm run deploy`.

Respaldo manual en cualquier momento: `node scripts/exportar.mjs --version <actual>` (sin `--final`).

## Consultas útiles

```sql
-- últimas 20 preguntas
SELECT creado, username, pregunta, modelo, latencia_ms FROM consultas ORDER BY id DESC LIMIT 20;
-- qué chunks se usaron en una consulta
SELECT json_extract(value, '$.ref'), json_extract(value, '$.puntaje') FROM consultas, json_each(registro, '$.chunks') WHERE consultas.id = 1;
-- cuántas respondió cada modelo (respaldo en acción)
SELECT modelo, count(*) FROM consultas GROUP BY modelo;
```

Desde la terminal: `npx wrangler d1 execute pacha-rag --remote --command "<sql>"`.
