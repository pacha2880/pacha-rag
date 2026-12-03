---
clave: halim2020b-cap5-combinatoria-probabilidad
libro: Halim, Halim & Effendy (2020). Competitive Programming 4, Libro 2
capitulo: 5 Mathematics (5.4 Combinatorics y 5.5 Probability Theory)
paginas: 298-307
tipo: libro-ficha
nivel: avanzado
temas: [Matemáticas, Combinatoria, Probabilidad, Programación Dinámica]
ver_tambien: [halim2020b-cap5-teoria-numeros, halim2020b-cap9-matematica-rara, halim2020b-cap8-descomposicion]
referencia: Halim, S., Halim, F. y Effendy, S. (2020). Competitive Programming 4: The Lower Bound of Programming Contests in the 2020s, Book 2. Edición de los autores (Lulu). https://cpbook.net
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Steven Halim, Felix Halim y Suhendry Effendy; no se reproduce su texto.
---

# Combinatoria y probabilidad: guía de coach

## Para quién y cuándo
Para quien ya maneja aritmética modular y programación dinámica básica y quiere contar objetos o calcular probabilidades. Conviene leerlo después de teoría de números, porque el cálculo de binomiales y Catalan grandes se apoya en el módulo.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Números de Fibonacci (y sus variantes) | inicial | DP lineal | 5.4.1, p. 298 |
| Coeficientes binomiales y triángulo de Pascal | avanzado | DP, módulo | 5.4.2, p. 299 |
| Números de Catalan | avanzado | binomiales | 5.4.3, pp. 300-301 |
| Combinatoria dentro de un concurso (OEIS, subproblema de otros) | avanzado | lo anterior | 5.4.4, pp. 301-302 |
| Probabilidad: fórmula cerrada o contar eventos con exploración | avanzado | combinatoria, DP | 5.5, pp. 305-307 |

## Señales de reconocimiento
- Si pide "de cuántas formas" y el número crece como los términos de Fibonacci → mira la recurrencia y la DP lineal antes de buscar fórmulas (p. 298).
- Si pide escoger k de n, o caminos en una cuadrícula → coeficientes binomiales (p. 299).
- Si cuenta paréntesis bien balanceados, triangulaciones de polígonos convexos o caminos monótonos → números de Catalan (pp. 300-301).
- Si la combinatoria aparece escondida en un problema grande → trátala como un subproblema que se combina con otra técnica (p. 301).
- Si es online y puedes generar las salidas pequeñas → busca la sucesión en OEIS; puede darte la fórmula general (p. 302).
- Si se pide la probabilidad de un evento con pocas opciones → intenta una fórmula de O(1), caso por caso, como en el problema de las puertas con vacas y autos (p. 305).
- Si la fórmula es difícil de derivar pero el espacio muestral se puede recorrer → cuenta eventos explorando: búsqueda completa o DP sobre el espacio de muestras (p. 306).

## Consejos del autor
- Los problemas clásicos con Fibonacci o Catalan "puros" son cada vez más raros en 2020; lo moderno es combinatoria como subproblema de uno mayor (p. 301).
- Aprovecha OEIS y Wolfram Alpha para detectar la sucesión y simplificar fórmulas, cuando el concurso lo permita (p. 302).
- Los temas combinatorios más raros e interesantes están en la sección 9.15; no los estudies antes de dominar esta (adaptación).
- La probabilidad suele reducirse a dos cosas: derivar una fórmula directa o contar sobre un espacio de muestra. Decide primero cuál de las dos (p. 305).
- Ejercitar a mano es parte del capítulo: el libro deja ejercicios escritos como "¿cuál de fib, C(n,k) y Cat(n) es más difícil de factorizar?" (p. 301).

## Trampas y errores típicos
- Calcular binomiales con factoriales desborda rápido; el problema UVa 00369 está en el libro precisamente para vigilar eso (adaptación).
- Para valores grandes de n necesitarás trabajar módulo un primo; ve antes la ficha de teoría de números (adaptación).

## Problemas recomendados
- UVa 00495 - Fibonacci Freeze
- UVa 00369 - Combinations
- UVa 10223 - How Many Nodes? (Catalan)
- UVa 11401 - Triangle Counting
- UVa 10784 - Diagonal
- UVa 10491 - Cows and Cars (probabilidad)
- UVa 11628 - Another Lottery (probabilidad)
