---
clave: halim2020b-cap6-adhoc-dp
libro: Halim, Halim & Effendy (2020). Competitive Programming 4, Libro 2
capitulo: 6 String Processing (6.1 Overview, 6.2 Ad Hoc String Harder, 6.3 String Processing with DP)
paginas: 325-332
tipo: libro-ficha
nivel: mixto
temas: [Cadenas, Ad Hoc, Programación Dinámica, Estrategia]
ver_tambien: [halim2020b-cap6-busqueda-patrones, halim2020b-cap6-sufijos, halim2020b-cap8-dp-avanzada]
referencia: Halim, S., Halim, F. y Effendy, S. (2020). Competitive Programming 4: The Lower Bound of Programming Contests in the 2020s, Book 2. Edición de los autores (Lulu). https://cpbook.net
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Steven Halim, Felix Halim y Suhendry Effendy; no se reproduce su texto.
---

# Cadenas: ad hoc difícil y DP sobre cadenas, guía de coach

## Para quién y cuándo
Para quien ya hizo el procesamiento básico de cadenas del Libro 1 y la DP del cap. 3. Es la puerta de entrada al capítulo 6: primero el entrenamiento de implementación y luego la DP sobre cadenas.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Panorama: por qué las cadenas salen menos que grafos y matemática | inicial | ninguno | 6.1, p. 325 |
| Cifrados, parsers recursivos y expresiones regulares | avanzado | cadenas básicas del Libro 1 | 6.2, pp. 326-328 |
| Distancia de edición (alineamiento) y LCS | avanzado | DP clásica | 6.3.1-6.3.2, pp. 329-331 |
| DP no clásica sobre cadenas, incluida la DP por dígitos | avanzado | DP | 6.3.3, pp. 331-332 |

## Señales de reconocimiento
- Si el enunciado es largo, tedioso y de formato complicado → es ad hoc de cadenas; en ICPC suele ser el problema "regalo" que casi todos resuelven (p. 325).
- Si la entrada es una gramática con paréntesis anidados → parser recursivo (p. 326).
- Si solo se pide reconocer un patrón de texto simple y tu lenguaje tiene regex → una línea con expresión regular puede bastar (p. 327).
- Si piden la mejor alineación de dos cadenas, o el costo mínimo de convertir una en otra → alineamiento/edición (p. 329).
- Si preguntan por la subsecuencia común más larga → LCS (p. 331).
- Si piden contar números en un rango con una propiedad de sus dígitos → DP por dígitos, que el autor ve cada vez más popular (p. 329).

## Consejos del autor
- Si eres de IOI, hojea todo el capítulo salvo 6.3, pues la DP con cadenas sí cae en IOI; el resto está fuera del temario (p. 325).
- En DP sobre cadenas se manipulan índices enteros, no subcadenas: pasar subcadenas como parámetro es lento y difícil de memorizar (p. 329).
- Resolver muchos ad hoc de cadenas mejora tu programación, aunque ya casi no aparecen como problema serio (p. 325).
- Los dos DP clásicos (alineamiento y LCS) los debe conocer todo competidor, aunque son cada vez más raros (p. 329).
- La razón que da el autor de la escasez de cadenas: la entrada y salida de texto es más difícil de analizar y formatear con exactitud que la de enteros (p. 325).

## Trampas y errores típicos
- Las cadenas traen espacios y saltos de línea que complican el parseo; el autor lo señala como la causa de que se usen poco (p. 325).
- Con DP sobre cadenas, usar subcadenas como estado hace que la memoización falle por tiempo (p. 329).

## Problemas recomendados
- UVa 00494 - Kindergarten Counting Game (regex)
- UVa 00325 - Identifying Legal Pascal Real Constants (regex)
- Kattis polish (parser recursivo)
- Kattis imagedecoding (run-length encoding)
- UVa 10405 - Longest Common Subsequence
- Kattis stringfactoring (DP no clásica)
