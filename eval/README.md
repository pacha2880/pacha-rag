# Evaluación

- `preguntas*.jsonl`, `preguntas.md`, `clave-cf.json`: preguntas de prueba escritas a mano, con lo que la respuesta debe incluir.
- `resultados-*.md` y `.jsonl`: respuestas del bot a esas preguntas en cada versión, generadas con `scripts/evaluar.mjs`. Desde p14 traen la nota del juez; las anteriores (p4 a p8) son de Groq, sin esa nota, y no se comparan con ellas.
- `linea-base.json`: la corrida contra la que se comparan las siguientes.
- `veredictos-cf.jsonl`: juicio de las respuestas del set de Codeforces (p6 contra p7).
- `listas.jsonl`: pedidos sobre las listas de problemas, con el comando exacto esperado (nombres inventados). Lo usa `scripts/evaluar-listas.mjs`.

## Evaluar las respuestas

```bash
npm run evaluar                       # las 49 preguntas, y compara con la línea base
npm run evaluar -- --fijar-base       # además, esta corrida pasa a ser la línea base
npm run evaluar -- --solo q01,cfA03   # solo esas
npm run evaluar -- --control          # prueba al juez con una respuesta inútil: casi ninguna debe servir
npm run evaluar -- --exigir           # termina con error si la nota baja más de 10 puntos
```

Tarda unos 8 minutos, cuesta alrededor de US$ 0,90 y necesita `ADMIN_TOKEN`, `PACHA_RAG_URL` y `ANTHROPIC_API_KEY` en `.dev.vars`.

- **Qué mide:** la reescritura y la búsqueda de producción, y la respuesta de Haiku con el código de `src/`. Evalúa el prompt desplegado y se detiene si el de la carpeta es otro. No pasa por el filtro del grupo, las frases fijas, las listas ni los modelos de respaldo.
- **Tres preguntas van distinto en el chat:** q18 («dame un problema») lo contesta la lista de pacha-coach, y q22 y q23 suelen recibir una frase fija. Su nota aquí solo sirve para comparar versiones.
- **Fecha fija:** el prompt dice que hoy es 30 de noviembre de 2026; si no, las preguntas de la SanSi Cup cambiarían de respuesta correcta cada día.
- **Nota:** el juez (`scripts/juez.mjs`, Sonnet) marca cada respuesta como ✅ sirve (1), 🟡 parcial (0,5) o ❌ no sirve (0). Romper un «no debe» es ❌; un dato inventado deja la respuesta en 🟡 como mucho.
- **Ruido:** cada pregunta se responde y se califica una vez, y varias cambian solas: al repetir 4 con el mismo p14, 2 cambiaron de nota. Una diferencia total de menos de 10 puntos puede ser azar. Antes de concluir que algo empeoró, lee esas respuestas.
- **Si cambias el juez,** sube `JUEZ` y vuelve a fijar la línea base: las notas de jueces distintos no se comparan.

Las respuestas citan, con fragmentos breves y su fuente, el PachaBook (Salguero Morales, R. J., 2025, *112 consejos para dominar la ICPC*, https://pacha2880.github.io/pachabook/), la tesis de Salguero Morales, R. J. (2025), *Estrategias y herramientas para la preparación de equipos en competencias de programación universitarias* (trabajo de grado, Universidad Mayor de San Simón), que no está en este repositorio, y las obras de [`corpus/FUENTES.md`](../corpus/FUENTES.md). Los derechos de cada obra son de sus autores.
