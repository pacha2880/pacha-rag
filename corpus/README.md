# corpus de pacha-rag

Todo lo que se indexa en Vectorize sale de esta carpeta. Origen principal: la carpeta local de la tesis (inventario completo del 29-nov-2026, 433 archivos revisados).

**En el repositorio público solo están las piezas propias o publicables** (PachaBook, fichas, comunidad, eventos, datos LATAM). La tesis, `articulos/`, `_trabajo/`, `_chunks/` y la encuesta quedan fuera: tienen derechos de terceros o datos de personas encuestadas. Hay una copia privada; sin ellas, `scripts/chunk.mjs` se detiene (a propósito: `ingest.mjs` borraría del índice lo que falte). Referencias completas y derechos: [`FUENTES.md`](FUENTES.md).

| Carpeta | Qué hay | ¿Se indexa? |
|---|---|---|
| `pachabook/` | Fuente LaTeX del PachaBook (112 consejos + 13 extras) | Sí: un consejo = un chunk |
| `tesis/` | Tesis tal como se presentó, en markdown sin imágenes, y el resumen oficial | Sí: por sección |
| `articulos/` | Texto extraído (pdftotext) de los artículos citados | Sí |
| `fichas/` | Fichas de coach de los libros técnicos y artículos | Sí |
| `comunidad/` | Fichas de comunidad (Codeforces) | Sí |
| `eventos/` | Datos de concursos con nombre propio (SanSi Cup 2026), una sección `##` = un chunk. Tienen prioridad máxima, y si la pregunta nombra el evento siempre entran (alias en `src/buscar.ts`, `EVENTOS`) | Sí |
| `datos/` | Encuesta a competidores destacados, agregada y sin nombres | Sí: una fila = un chunk |
| `_originales/` | PDF originales. En `.gitignore`: tienen copyright de terceros | No |
| `_trabajo/` | Referencias del PachaBook y notas para el chunking | No |

## pachabook/

| Archivo | Qué es | Origen |
|---|---|---|
| `contenido.tex` | Texto completo del PachaBook: 112 consejos en secciones y niveles, con los comentarios de cada sección | El repo del PachaBook. Es idéntico a lo publicado en https://pacha2880.github.io/pachabook/ |

Cómo está armado el `.tex` (macros y numeración): ver `_trabajo/estructura_pachabook.md`.

## tesis/

| Archivo | Qué es | Origen |
|---|---|---|
| `tesis.md` | *Estrategias y herramientas para la preparación de equipos en competencias de programación universitarias*, R. J. Salguero Morales, UMSS, defendida el 04-jul-2025. Incluye los capítulos 1 a 6 y los anexos A a F. Se quitaron las 62 imágenes en base64 y se mantuvieron sus leyendas | la versión entregada de la tesis |
| `resumen.md` | Resumen oficial de la tesis (2 páginas) | el resumen oficial entregado |

PDF final de referencia: `_originales/tesis_final.pdf` (no está en el repo).

## articulos/

Todos están en la bibliografía de la tesis. Las claves usan el formato `autorAÑO`.

| Clave | Referencia | Lo cita | Palabras |
|---|---|---|---|
| `amraii2007` | Amraii, S. A. (2007). *Observations on teamwork strategies in the ACM ICPC*. Crossroads 14(1) | Tesis y PachaBook (bibliografía) | 2.7k |
| `arefin2006` | Arefin, A. S. (2006). *Art of Programming Contest*, cap. 2 "Game plan for a contest" | Tesis y PachaBook | 2.6k |
| `bloomfield2016` | Bloomfield & Sotomayor (2016). *A Programming Contest Strategy Guide*. SIGCSE '16 | Tesis y PachaBook (consejos 47-61) | 6.1k |
| `ernst1996` | Ernst, Moelands & Pieterse (1996). *Teamwork in Programming Contests: 3×1=4*. Crossroads 3(2) | Tesis y PachaBook | 2.8k |
| `liu2008` | Liu, R. (2008). *Training ICPC Teams: A Technical Guide*. CLIS | Tesis y PachaBook | 6.5k |
| `manzoor2001` | Manzoor, S. (2001). *Common mistakes in online and real-time contests*. Crossroads | Tesis y PachaBook | 6.1k |
| `trotman2008` | Trotman & Handley (2008). *Programming contest strategy*. Computers & Education 50 | Tesis y PachaBook (consejo 56) | 9.5k |
| `revilla2008` | Revilla, Manzoor & Liu (2008). *Competitive Learning in Informatics: The UVa Online Judge Experience*. Olympiads in Informatics 2 | Tesis y PachaBook (consejo 108) | 8.5k |
| `polya1957_resumen` | Resumen de 4 páginas de Pólya (1957), *How to Solve It*. El libro completo no está en la carpeta | Tesis y PachaBook (consejos 10-12, 80-84) | 0.8k |
| `cabero2019` | Cabero Tapia, S. P. (2019). *Institutional entrepreneurs*, tesis doctoral de la TU Berlin sobre el origen del ICPC en Bolivia | Tesis (cap. 2.3) | 32.6k |
| `carvajal2016` | Carvajal Yucra et al. (2016). *Introducción en C++ a la Programación Competitiva*. Capítulo ACM-ICPC UMSA, licencia CC BY-NC-SA | Tesis | 41.1k |
| `lazaro2016` | Lázaro Carrillo et al. (2016). *Desarrollo e implementación de un marco de trabajo para el entrenamiento en programación competitiva*. UCT 20(79) | Tesis | 4.0k |
| `laaksonen2020` | Laaksonen, A. (2020). *Competitive Programmer's Handbook*. Descargado de https://cses.fi/book/book.pdf (296 p.) | Tesis | 81.6k |
| `soullless2025` | Anri, Z. ("soullless") (2025). *You might break – and that's okay*. Libro motivacional para competidores: burnout, constancia y mentalidad. Es material de coaching, así que **va completo** | PachaBook (consejos 7, 109-112) y tesis | 14.3k |
| `ebtech2019` | EbTech (2019). *How to interpret contest ratings*. Blog de Codeforces. **Resumen en español** escrito por Claude, no es el texto original | Tesis | 0.9k |
| `colingalen2022` | ColinGalen (2022). *Unlocking your intuition* (video). **Resumen en español** de la transcripción, escrito por Claude | Tesis y PachaBook (consejos 80-84) | 1.1k |

## datos/

| Archivo | Qué es | Origen |
|---|---|---|
| `latam_problemas_2017_2024.csv` | 78 problemas de los regionales LATAM 2017 y 2019-2023: año, letra, equipos, resueltos, intentos, % y tags. Va a una tabla de D1 para recomendar problemas, no a Vectorize | la carpeta de la tesis (`Recolección de Datos/contest_data_classified.csv`), igual al repo pacha2880/ICPC-latam-datos |
| `latam_tags.csv` | Diccionario de los números de tag (generales y específicos) | Mismo repo, `tags.csv` |
| `encuesta_practicas.csv` | Cada práctica, con su importancia, dificultad y aplicabilidad promedio y la distribución de respuestas de los competidores destacados encuestados. Ya está agregada y no tiene nombres | la carpeta de la tesis (`Encuestitas/datos_procesados.csv`) |

## Libros técnicos (decidido: solo fichas)

- **Libros técnicos:** CP4 Libro 1 y Libro 2 (Halim, en inglés), Laaksonen, Carvajal y *Book of Proof* (Hammack, no citado pero pedido explícitamente). Su texto queda en `_originales/*.txt` y **no se indexa**. Lo que se indexa son las fichas de coach de `fichas/` (plantilla en `fichas/PLANTILLA.md`, piloto en `fichas/_piloto/`). El CP4 en español se descartó: está escaneado y sin texto.

## Lo que se dejó fuera a propósito

- **Criterio (decidido el 29-nov):** solo entra lo que cita la tesis o el PachaBook. Por eso quedan fuera aunque sean relevantes: De Boer (*Finding Winning Patterns in ICPC data*), Manzoor (*Analyzing Programming Contest Statistics*), *The Internet Programming Contest* (Duke) y las tesis de otras personas sobre la OBI (V-BLOOM, ODISEA, Tutor inteligente).

- **Datos personales:** `consentimientos/`, `Encuestitas/encuestas/` (un CSV por persona encuestada), formularios, cartas, solicitudes y fotos.
- **Borradores de la tesis** (versiones 1 a 4, `Documento Total`, `Primer borrador UwU`, etc.): duplicarían chunks.
- **Duplicados exactos** en `impreso/`, `imprimarrr/` y `imprimir/` (verificados por md5).
- **Tesis y material de otras personas** sin relación con el tema: 3DES, lenguaje de señas, detección de código duplicado, talleres de formato.
- **Datos crudos y código:** scoreboards, `contest-packages.tar` (627 MB de paquetes de problemas), notebooks y scripts. Sus conclusiones ya están en el capítulo 3 de la tesis.
- **`notas analisis.txt`:** es el borrador del análisis del capítulo 3, que ya está en `tesis.md`.

## eventos/

| Archivo | Qué es | Origen |
|---|---|---|
| `sansicup2026.md` | Lo esencial de la SanSi Cup 2026: es individual, la final es el 19-dic en el Centro MEMI (13:30 a 17:30, 6 a 8 problemas, ranking ICPC), el taller es del 14 al 18-dic con sus temas, y trae la clasificatoria y cómo entrenar para un concurso individual. No incluye la lista de clasificados (tiene nombres de personas) | Repo [elprogramadorr/sansicup-2026](https://github.com/elprogramadorr/sansicup-2026), `origin/main` al 29-nov: `web-2026/pagina/inicio.md` (manda cuando hay diferencias), la propuesta y el reglamento de la clasificatoria |

Al cambiar algo del evento: editar el `.md`, correr `node scripts/chunk.mjs` y después `node scripts/ingest.mjs --solo eventos`.
