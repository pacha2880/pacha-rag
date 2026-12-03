# Mejora de las respuestas (2-dic-2026)

Objetivo: que el bot sea un buen coach, que cite bien y que entienda a la gente. Cada paso lo revisó un crítico Sonnet experto en el área.

## 1. Diagnóstico

- **Cobertura:** están todos los textos con contenido de entrenamiento que citan la tesis y el PachaBook. Las referencias que faltan son sitios web (AtCoder, BOCA, reglas de la ICPC), que no conviene indexar porque cambian. Pólya y EbTech solo están como resumen.
- **Registros reales (57 consultas):** la charla ya funciona bien. En las respuestas del RAG hay tres problemas:
  - **Citas de paper:** «Liu (2008)», «(p. 164)» sin decir el libro, «Anri insiste» sin presentarla.
  - **Cifras inventadas:** «resuélvelos en Codeforces 800-900».
  - **Insulto mal clasificado:** «Puto» se tomó como negación.
- **Idioma:** no conviene traducir las fuentes. El embedding es multilingüe, la reescritura busca en español e inglés, los contextos están en español y el modelo lee inglés y responde en español. Traducir cuesta, mete errores y no mejora la búsqueda. El crítico coincidió.
- **Calidad de extracción:** 4 artículos clave salieron mezclados por las dos columnas del PDF (Bloomfield, Manzoor, Lázaro y Revilla). Bloomfield sostiene los consejos 47 a 61 del PachaBook.

## 2. Cambios

| Cambio | Dónde |
|---|---|
| Cada fuente llega al modelo con un nombre humano y quién es el autor («el consejo 47 del PachaBook», «la guía de Rujia Liu, coach…»); prompt «cómo citar como coach» | `src/fuentes.ts`, `src/responder.ts` |
| Regla única contra cifras, fechas y problemas inventados; prioridad explícita: Pacha → libros y artículos → comunidad | `src/responder.ts` (prompt p7) |
| 4 artículos reextraídos en orden de lectura (`pdftotext` sin `-layout`, sin bibliografía), con 79 contextos nuevos | `corpus/articulos/`, `corpus/_chunks/contextos/articulos_reextraccion.jsonl` |
| EbTech: resumen completo hecho desde el blog original (API de Codeforces) | `corpus/articulos/ebtech2019.md` |
| **Comunidad:** 20 blogs de Codeforces con ≥ 25 votos y sus comentarios más votados, resumidos en 30 secciones. Pesan 0,85 (menos que todo lo de Pacha), entran como máximo 2 de 5 y van al final del prompt | `scripts/codeforces.mjs`, `corpus/comunidad/`, `src/buscar.ts` |
| Memoria corta: el último intercambio (30 min, por persona y chat). La reescritura decide si la pregunta es de seguimiento y solo entonces lo usa | `src/estado.ts`, `src/buscar.ts`, `src/index.ts` |
| Insultos: solo groserías claras dirigidas al bot. «Huevón», «¡maldito WA!» y «puta madre qué difícil» no cuentan | `src/charla/disparo.ts` |
| Evaluación: 24 preguntas estilo Codeforces; se puede elegir el modelo (120b de Groq y luego el de Workers AI) para no gastar el 20b | `eval/preguntas-cf.jsonl`, `scripts/evaluar.mjs` |

## 3. Críticos expertos (Sonnet)

1. **Cobertura y registros:**
   - No traducir.
   - Poner etiquetas humanas a las fuentes.
   - Prohibir cifras inventadas.
   - Clasificar los insultos.
   - Marcar los resúmenes como resúmenes.
   - Limpiar el ruido de los PDF.
2. **Fichas de comunidad:**
   - Blindar la ficha de depresión, que se reescribió sin detalles de la ideación.
   - Corregir dos atribuciones.
   - Matizar a Radewoosh («el entrenamiento organizado es una excusa»): para el grupo de Pacha, las sesiones sí cuentan.
   - Quitar 3 fichas de poco valor.
3. **Código:**
   - La memoria se usa solo si es seguimiento y nunca sin `user_id`.
   - Menos tokens de contexto previo.
   - Reglas del prompt fusionadas.
   - Groserías sin falsos positivos bolivianos.

## 4. Resultado

Medición con las mismas 24 preguntas estilo Codeforces (`eval/preguntas-cf.jsonl`). Las escribieron 2 subagentes a partir de blogs y comentarios reales. Un juez Sonnet calificó a ciegas: no sabía cuál respuesta era de antes y cuál de después, y el orden se sorteó en cada pregunta.

| | Antes (p6) | Después (p7) |
|---|---|---|
| Gana | 4 | **18** (2 empates) |
| Utilidad (1-5) | 2,92 | **3,58** |
| Fidelidad | 2,71 | **3,29** |
| Citas | 2,63 | **2,96** |
| Tono | 3,17 | **3,58** |

Lo que el juez todavía vio débil en p7:

- **Citas académicas:** el modelo copiaba los años de las etiquetas («Kelly (2019)»).
- **Poca empatía:** las preguntas emocionales arrancaban directo con viñetas.
- **Atribuciones dudosas:** algunos consejos atribuidos sin base clara.

**Segunda iteración (p8):**

- Etiquetas sin años.
- Regla de empezar con una frase cálida y respetar lo que la persona dice que no quiere hacer.
- Prohibido «Autor (año)».

Validado con 6 preguntas (`eval/resultados-v2-p8-cf-p8.jsonl`): las respuestas emocionales abren reconociendo cómo se siente la persona, las citas salen sin años y las atribuciones revisadas eran correctas (el stress test sí es el consejo 107 del PachaBook).

Archivos: `eval/resultados-v2-p6-cf-base.*`, `eval/resultados-v2-p7-cf-nuevo.*`, `eval/veredictos-cf.jsonl` y la clave del sorteo en `eval/clave-cf.json`.

## 5. Pendiente (con datos reales)

- **Comunidad:** agregar blogs de depuración, manejo del tiempo en el concurso y roles de equipo ICPC (el crítico los marcó como huecos), y verificar cada uno antes de indexarlo.
- **Memoria:** confirmar con uso real que «¿y eso cómo?» se resuelve bien. La reescritura decide si es seguimiento; mirar `registro.previo` en D1.
- **Pólya:** sigue solo como resumen. Si consigues el libro, se hace una ficha.
