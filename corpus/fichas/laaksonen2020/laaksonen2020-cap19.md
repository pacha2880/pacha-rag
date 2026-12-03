---
clave: laaksonen2020-cap19
libro: Laaksonen (2020). Competitive Programmer's Handbook
capitulo: 19 Paths and circuits
paginas: 173-180
tipo: libro-ficha
nivel: mixto
temas: [Grafos, Caminos Eulerianos, Caminos Hamiltonianos, Heurísticas]
ver_tambien: [laaksonen2020-cap10, laaksonen2020-cap5, laaksonen2020-cap11-12]
referencia: Laaksonen, A. Competitive Programmer's Handbook (versión consultada: borrador del 3 de julio de 2018). https://cses.fi/book/book.pdf
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Antti Laaksonen; no se reproduce su texto.
---

# Caminos y circuitos: guía de coach

## Para quién y cuándo
Para quien ya domina recorridos de grafos y DP sobre subconjuntos (cap. 10). El capítulo contrasta dos problemas que parecen parecidos y son muy distintos en dificultad: uno fácil de decidir y otro NP-difícil. Léelo cuando quieras reconocer rápido cuál de los dos tienes enfrente. Euler es de nivel avanzado; De Bruijn y el recorrido del caballo son más raros y se pueden dejar para el final.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Camino euleriano: condición y construcción | avanzado | cap. 12 | 19.1, pp. 173-177 |
| Camino hamiltoniano: es NP-difícil; fuerza bruta y DP | avanzado | cap. 10.5 | 19.2, pp. 177-178 |
| Secuencias de De Bruijn | experto | 19.1 | 19.3, pp. 178-179 |
| Recorrido del caballo y la regla de Warnsdorf | experto | cap. 5 | 19.4, pp. 179-180 |

## Señales de reconocimiento
- Si hay que recorrer cada arista exactamente una vez → camino euleriano, con una regla simple sobre grados (p. 173).
- Si hay que visitar cada nodo exactamente una vez → hamiltoniano, y la regla simple no existe (p. 173).
- Si en el hamiltoniano n es pequeño (el libro da un algoritmo con 2^n por n al cuadrado) → DP sobre subconjuntos (p. 178).
- Si hay que construir una cadena que contenga todas las secuencias de cierta longitud → De Bruijn, que se reduce a un camino euleriano (p. 178).
- Si hay que mover un caballo por todas las casillas de un tablero → camino hamiltoniano en un grafo de movimientos; usa backtracking con la regla de Warnsdorf (p. 179).

## Consejos del autor
- Euler y Hamilton parecen conceptos gemelos, pero existe una regla sencilla y un algoritmo eficiente para el primero, mientras que para el segundo no se conoce algoritmo eficiente (p. 173).
- Para construir un camino euleriano el libro presenta el método de Hierholzer, eficiente (p. 175).
- Como no se conoce forma eficiente de decidir si hay camino hamiltoniano, tampoco la hay de construirlo, y la búsqueda ingenua cuesta al menos O(n!) (p. 178).
- Un truco para el caballo: mover siempre hacia la casilla con menos salidas posibles (p. 179).
- Nota histórica del autor: el problema de los puentes de Königsberg (1736) dio origen a la teoría de grafos (p. 173).

## Trampas y errores típicos
- Confundir "todas las aristas" con "todos los nodos" lleva a probar el algoritmo equivocado (p. 173).
- No intentes una condición simple para Hamilton: en casos especiales hay garantías, pero no en general (p. 177).
- Recorrer permutaciones con n alrededor de 20 no cabe; para eso la DP sobre subconjuntos (p. 178).
