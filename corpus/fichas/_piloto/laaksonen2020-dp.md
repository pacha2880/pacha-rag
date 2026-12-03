---
clave: laaksonen2020-dp
libro: Laaksonen (2020). Competitive Programmer's Handbook
capitulo: 7 Dynamic programming
paginas: 65-76
tipo: libro-ficha
nivel: avanzado
temas: [Programación Dinámica, Matemáticas, Procesamiento de Cadenas]
referencia: Laaksonen, A. Competitive Programmer's Handbook (versión consultada: borrador del 3 de julio de 2018). https://cses.fi/book/book.pdf
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Antti Laaksonen; no se reproduce su texto.
---

# Programación dinámica: guía de coach

## Para quién y cuándo
Para quien ya maneja recursión, búsqueda completa y el problema de monedas con greedy (caps. 5 y 6). El autor lo llama un hito en la carrera de todo competidor. Es una introducción breve, sin ejercicios: úsala para ver los patrones clásicos y luego practica en un juez.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Idea general y los dos usos: optimizar y contar | inicial | recursión | p. 65 |
| Monedas: recurrencia, memoización, reconstruir la solución, contar formas | inicial | recursión, greedy de monedas (cap. 6, p. 57) | pp. 65-70 |
| Subsecuencia creciente más larga | avanzado | monedas | "Longest increasing subsequence", pp. 70-71 |
| Caminos en una cuadrícula | avanzado | monedas | "Paths in a grid", pp. 71-72 |
| Mochila (qué sumas son posibles) | avanzado | monedas | "Knapsack problems", pp. 72-73 |
| Distancia de edición entre cadenas | avanzado | LIS, cuadrícula | "Edit distance", pp. 74-75 |
| Conteo de teselaciones (estados no numéricos) | experto | mochila, cuadrícula | "Counting tilings", pp. 75-76 |

Relacionados en otras partes del libro: DP con bits (10.5, p. 102) y DP sobre grafos acíclicos (16.2, p. 151).

## Señales de reconocimiento
- Si pide un mínimo o un máximo, o "cuántas formas hay" → piensa en DP (p. 65).
- Si el greedy de monedas falla porque los valores son arbitrarios → DP (p. 65).
- Si pide el conteo módulo un primo grande (como 10^9+7) → DP de conteo (p. 70).
- Si busca la subsecuencia creciente más larga de un arreglo → DP clásica; el libro avisa que existe versión O(n log n) (pp. 70-71).
- Si recorres una cuadrícula moviéndote en dos direcciones y optimizas una suma → DP sobre la cuadrícula (p. 71).
- Si pregunta qué sumas se pueden formar eligiendo objetos → mochila (p. 72).
- Si compara dos cadenas con operaciones mínimas → distancia de edición (p. 74).
- Si hay que llenar una cuadrícula y la fila actual solo depende de la anterior, con ancho chico → DP por filas (p. 75).

## Consejos del autor
- Lo difícil no es la idea, sino aplicarla a problemas distintos (p. 65).
- Piensa la solución como función recursiva; impleméntala de forma iterativa, que es más corta y rápida (p. 68).
- Si te piden también la solución y no solo el valor, guarda cómo llegaste a cada estado (p. 68).
- En el conteo de teselaciones conviene girar la cuadrícula para que el lado corto sea el exponente (p. 76).
- Una fórmula cerrada puede existir, pero el error numérico puede hacerla inútil (p. 76).
- El capítulo no trae lista de problemas ni consejos de entrenamiento más allá de esto.
