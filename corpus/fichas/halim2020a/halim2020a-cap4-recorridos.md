---
clave: halim2020a-cap4-recorridos
libro: Halim, Halim & Effendy (2020). Competitive Programming 4, Libro 1
capitulo: 4.1-4.2 Graph (introducción y recorridos de grafos)
paginas: 193-214
tipo: libro-ficha
nivel: inicial
temas: [Grafos, DFS, BFS, Flood Fill, Orden Topológico, Componentes Conexas]
ver_tambien: [halim2020a-cap2-propias, halim2020a-cap4-caminos-minimos, halim2020a-cap4-grafos-especiales, "Libro 2, componentes fuertemente conexas avanzadas"]
referencia: Halim, S., Halim, F. y Effendy, S. (2020). Competitive Programming 4: The Lower Bound of Programming Contests in the 2020s, Book 1. Edición de los autores (Lulu). https://cpbook.net
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Steven Halim, Felix Halim y Suhendry Effendy; no se reproduce su texto.
---

# Recorridos de grafos: guía de coach

## Para quién y cuándo
Para quien ya sabe guardar un grafo (sección 2.4.1) y maneja recursión. El libro avisa que el capítulo no es para quien nunca vio teoría de grafos: da por sabida la terminología básica (tabla 4.1). Es la puerta de entrada a todo el resto de grafos.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| DFS y BFS | inicial | recursión, cola, lista de adyacencia | 4.2.2-4.2.3, pp. 195-197 |
| Componentes conexas | inicial | DFS | 4.2.4, p. 198 |
| Flood fill en cuadrículas | inicial | DFS o BFS | 4.2.5, p. 199 |
| Orden topológico | inicial | DFS | 4.2.6, pp. 200-201 |
| Chequeo de bipartito y de ciclos en dirigido | avanzado | DFS | 4.2.7-4.2.8, pp. 202-204 |
| Puntos de articulación y puentes | avanzado | DFS | 4.2.9, pp. 205-207 |
| Componentes fuertemente conexas (Kosaraju o Tarjan) | avanzado | DFS, grafo transpuesto | 4.2.10, pp. 208-210 |
| Resumen en concursos | inicial | lo anterior | 4.2.11, pp. 211-214 |

## Señales de reconocimiento
- Si hay una cuadrícula y piden contar regiones o su tamaño → flood fill (p. 199).
- Si piden saber si dos nodos están conectados o cuántas componentes hay → recorrido o Union-Find (p. 198).
- Si hay dependencias o prerrequisitos sin ciclos → orden topológico (p. 200).
- Si hay un grafo dirigido con ciclos que conviene "contraer" para obtener un DAG → componentes fuertemente conexas (p. 211).
- Si el grafo es sin pesos y piden distancia mínima → BFS (sección 4.4.2, p. 223).

## Consejos del autor
- Tanto DFS como BFS aparecen en muchas variantes; cualquiera puede salir en IOI o ICPC (p. 211).
- El flood fill fue muy frecuente en el pasado, aunque el libro observa que salen cada vez menos problemas nuevos (p. 211).
- El orden topológico casi nunca se pide solo: sirve de paso previo para DP sobre DAG (p. 211).
- Bipartito, ciclo y puentes son buenos de saber, pero hoy aparecen poco en jueces (p. 211).
- Si el torneo permite código impreso, lleva tu implementación de SCC (p. 211).
- Al autor le resulta más fácil resolver muchos de estos problemas con DFS recursivo, que usa menos memoria (p. 211).
- En general, en ICPC hay al menos un problema de grafos por set, pero cada tipo específico tiene poca probabilidad; el autor no da atajo: hay que estudiar todo (p. 194).

## Trampas y errores típicos
- Casos esquina en flood fill como cuadrículas que se "enrollan" por los bordes (UVa 11094).
- Para IOI, parte de este material está fuera del temario; el libro lo marca sección por sección (p. 194).

## Problemas recomendados
- UVa 00572 - Oil Deposits (flood fill, contar componentes)
- UVa 11094 - Continents (flood fill con trampa)
- Kattis wheresmyinternet (conectividad)
- Kattis builddeps (orden topológico con DFS)
- Kattis runningmom (ciclo en dirigido)
- UVa 00315 - Network (puntos de articulación)
- UVa 11838 - Come and Go (verificar SCC)
