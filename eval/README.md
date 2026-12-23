# Evaluación

- `preguntas*.jsonl`, `preguntas.md`, `clave-cf.json`: preguntas de prueba escritas a mano, con lo que la respuesta debe incluir.
- `resultados-*.md` y `.jsonl`: respuestas del bot a esas preguntas en cada versión, generadas con `scripts/evaluar.mjs`.
- `veredictos-cf.jsonl`: juicio de las respuestas del set de Codeforces.
- `listas.jsonl`: pedidos sobre las listas de problemas, con el comando exacto esperado (nombres inventados). Lo usa `scripts/evaluar-listas.mjs`.

Las respuestas citan, con fragmentos breves y su fuente, el PachaBook (Salguero Morales, R. J., 2025, *112 consejos para dominar la ICPC*, https://pacha2880.github.io/pachabook/), la tesis de Salguero Morales, R. J. (2025), *Estrategias y herramientas para la preparación de equipos en competencias de programación universitarias* (trabajo de grado, Universidad Mayor de San Simón), que no está en este repositorio, y las obras de [`corpus/FUENTES.md`](../corpus/FUENTES.md). Los derechos de cada obra son de sus autores.
