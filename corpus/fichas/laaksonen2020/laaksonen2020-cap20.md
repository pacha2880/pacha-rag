---
clave: laaksonen2020-cap20
libro: Laaksonen (2020). Competitive Programmer's Handbook
capitulo: 20 Flows and cuts
paginas: 181-194
tipo: libro-ficha
nivel: avanzado
temas: [Flujos, Cortes Mínimos, Emparejamientos, Grafos]
ver_tambien: [laaksonen2020-cap11-12, laaksonen2020-cap13, laaksonen2020-cap17]
referencia: Laaksonen, A. Competitive Programmer's Handbook (versión consultada: borrador del 3 de julio de 2018). https://cses.fi/book/book.pdf
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Antti Laaksonen; no se reproduce su texto.
---

# Flujos y cortes: guía de coach

## Para quién y cuándo
Para quien ya domina DFS, BFS y grafos dirigidos. El flujo básico es lo que separa a quien resuelve cinco o seis problemas de quien resuelve seis o más en un regional. Es de los capítulos más largos del libro: planifica varias sesiones. Lo valioso es aprender a reconocer cuándo un problema es "en realidad un flujo".

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Flujo máximo y corte mínimo; algoritmo de Ford-Fulkerson | avanzado | DFS, BFS | 20.1, pp. 182-186 |
| Caminos disjuntos por aristas y por nodos | avanzado | 20.1 | 20.2, pp. 186-187 |
| Emparejamiento máximo en grafo bipartito; teorema de Hall; teorema de König | avanzado | 20.1 | 20.3, pp. 187-190 |
| Cobertura de caminos; teorema de Dilworth | experto | 20.3 | 20.4, pp. 190-194 |

## Señales de reconocimiento
- Si hay una red con capacidades y piden cuánto se puede enviar de un origen a un destino → flujo máximo (p. 181).
- Si piden el costo mínimo de separar dos nodos quitando aristas → corte mínimo, que sale del mismo cálculo (p. 185).
- Si piden cuántos caminos sin aristas repetidas hay entre dos nodos → flujo con capacidad 1 (p. 186).
- Si hay dos grupos de elementos (personas y tareas, filas y columnas) y piden el mayor número de parejas posibles → emparejamiento bipartito, que se reduce a flujo (p. 187).
- Si piden la cobertura mínima de nodos o el mayor conjunto independiente en un grafo bipartito → teorema de König (p. 189).
- Si piden el mínimo de caminos que cubren todos los nodos de un grafo acíclico → cobertura de caminos mediante emparejamiento (p. 190).

## Consejos del autor
- Ford-Fulkerson no dice cómo elegir los caminos de aumento; la eficiencia depende de eso (p. 184).
- Con DFS suele funcionar bien, pero el peor caso es lento; hay dos remedios: buscar el camino con menos aristas (BFS, O(m^2 n)) o el algoritmo de escalado (O(m^2 log c)) (p. 185).
- En la práctica, el escalado es más fácil de implementar porque usa DFS; ambos alcanzan para los problemas habituales de concurso (p. 185).
- Al terminar el flujo máximo ya se conoce un corte mínimo (p. 185).
- Muchos problemas de emparejamiento y caminos se reducen a flujo; en lugar de inventar un algoritmo, modela el grafo adecuado (p. 187).
- Para emparejamientos en grafos generales existen algoritmos polinomiales, pero el libro se queda con el caso bipartito (p. 187).

## Trampas y errores típicos
- Un flujo no puede ser mayor que cualquier corte: cuando un flujo y un corte coinciden, ambos son óptimos (p. 186).
- Hallar una cobertura mínima de nodos o un conjunto independiente máximo es NP-difícil en grafos generales; solo en bipartitos se resuelve con flujo (p. 189).
- La cobertura general de caminos (donde un nodo puede repetirse) requiere agregar aristas al grafo de emparejamiento (p. 192).
