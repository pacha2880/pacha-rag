---
clave: laaksonen2020-cap23
libro: Laaksonen (2020). Competitive Programmer's Handbook
capitulo: 23 Matrices
paginas: 217-224
tipo: libro-ficha
nivel: avanzado
temas: [Matrices, Matemáticas, Recurrencias Lineales, Grafos]
ver_tambien: [laaksonen2020-cap21, laaksonen2020-cap7, laaksonen2020-cap24, laaksonen2020-cap22]
referencia: Laaksonen, A. Competitive Programmer's Handbook (versión consultada: borrador del 3 de julio de 2018). https://cses.fi/book/book.pdf
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Antti Laaksonen; no se reproduce su texto.
---

# Matrices: guía de coach

## Para quién y cuándo
Para quien ya conoce DP y potenciación modular (caps. 7 y 21). Es el capítulo que enseña a calcular un término enorme de una recurrencia, o contar caminos largos en un grafo, con exponenciación rápida de matrices. Nivel avanzado; el primer contacto suele costar, así que reserva una sesión para entenderlo con ejemplos pequeños.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Operaciones: suma, producto, identidad, potencia | avanzado | arreglos 2D, cap. 21 | 23.1, pp. 217-220 |
| Recurrencias lineales (Fibonacci y generalizaciones) | avanzado | 23.1, cap. 7 | 23.2, pp. 220-222 |
| Grafos y matrices: contar caminos de longitud k, caminos mínimos de k aristas, árboles generadores | experto | 23.1, caps. 11-13 | 23.3, pp. 222-224 |

## Señales de reconocimiento
- Si hay una recurrencia lineal con pocos términos y el índice pedido es de 10^18 → matriz y potencia, cuesta O(k^3 log n) (p. 221).
- Si la DP directa cuesta O(k n) y n es enorme → pasa a matrices (p. 220).
- Si piden el número de caminos de longitud exacta k entre dos nodos y k es grande → potencia de la matriz de adyacencia (p. 222).
- Si piden el camino mínimo que use exactamente k aristas → variante de la multiplicación con mínimos (p. 223).
- Si piden contar árboles generadores de un grafo → teorema de Kirchhoff, que el libro menciona como generalización de Cayley (p. 223).
- Si hay una cadena de Markov y piden la distribución tras muchos pasos → potencia de matriz (cap. 24, p. 231).

## Consejos del autor
- El producto de matrices no es conmutativo; el orden importa (p. 218).
- El producto ingenuo es cúbico y hay algoritmos mejores, pero el autor dice que no hacen falta en concursos (p. 219).
- La potencia de una matriz se calcula con la misma idea de la potencia modular, en O(n^3 log k) (p. 219).
- Muchos problemas con recurrencias lineales se transforman en una sola potencia de una matriz pequeña (p. 221).
- Cuando k es pequeño, vale la pena el cambio: de O(k n) a O(k^3 log n) (p. 221).

## Trampas y errores típicos
- El tamaño de la matriz crece con el número de términos de la recurrencia; si k es grande, k^3 ya no es barato (p. 221).
- Con respuestas módulo un primo, aplica el módulo en cada producto parcial para no desbordar (cap. 1, p. 7) **(adaptación)**.
- El capítulo no trae ejercicios.
