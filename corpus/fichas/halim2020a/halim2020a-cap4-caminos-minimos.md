---
clave: halim2020a-cap4-caminos-minimos
libro: Halim, Halim & Effendy (2020). Competitive Programming 4, Libro 1
capitulo: 4.4-4.5 Single-Source y All-Pairs Shortest Paths
paginas: 223-248
tipo: libro-ficha
nivel: avanzado
temas: [Grafos, Caminos Mínimos, Dijkstra, Bellman-Ford, Floyd-Warshall, BFS, Modelado]
ver_tambien: [halim2020a-cap4-recorridos, halim2020a-cap2-nolineales, halim2020a-cap3-greedy, halim2020a-cap4-grafos-especiales]
referencia: Halim, S., Halim, F. y Effendy, S. (2020). Competitive Programming 4: The Lower Bound of Programming Contests in the 2020s, Book 1. Edición de los autores (Lulu). https://cpbook.net
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Steven Halim, Felix Halim y Suhendry Effendy; no se reproduce su texto.
---

# Caminos mínimos: guía de coach

## Para quién y cuándo
Para quien domina BFS, colas de prioridad y listas de adyacencia. Es la sección de grafos con más ejercicios de ruta y la más útil para elegir bien el algoritmo.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| BFS como camino mínimo en grafo sin pesos | inicial | BFS | 4.4.2, pp. 223-226 |
| Dijkstra (versión original y versión modificada) | avanzado | cola de prioridad | 4.4.3, pp. 227-233 |
| Bellman-Ford y ciclos negativos | avanzado | grafos pesados | 4.4.4, pp. 234-236 |
| Variantes y resumen de SSSP en concursos | avanzado | lo anterior | 4.4.5, pp. 237-240 |
| Floyd-Warshall para todos los pares | avanzado | matriz de adyacencia | 4.5, pp. 241-245 |
| Tabla de decisión de algoritmos | avanzado | todo | 4.5.4, pp. 246-247 |

## Señales de reconocimiento
- Si el grafo no tiene pesos → BFS (p. 237).
- Si tiene pesos no negativos → Dijkstra, con el costo O((V+E) log V) (p. 237).
- Si hay pesos negativos o hay que detectar un ciclo negativo → Bellman-Ford (p. 234).
- Si V es de unos 450 o menos y piden distancias entre muchos pares, o el camino mínimo es un subproblema de otro difícil → Floyd-Warshall (p. 246).
- Si los vértices son estados (por ejemplo ciudad y combustible) → grafo implícito con camino mínimo (Kattis fulltank, p. 238).
- Si las aristas valen solo 0 o 1 → variante propia de camino mínimo listada en la tabla 4.3 (p. 237).

## Consejos del autor
- Decide primero si el grafo es con pesos: si no, BFS; si sí, Dijkstra (p. 237).
- Casi la mitad de los problemas de camino mínimo del libro son sin pesos, y muy pocos tienen pesos negativos (p. 237).
- El autor nota que casi todo SSSP se resuelve con Dijkstra, porque el factor log V no pesa mucho (p. 237, nota 21).
- Lo más importante no es conocer los algoritmos sino modelar el grafo oculto en el enunciado (p. 238).
- Resuelve al menos un problema por cada variante de la tabla 4.3 (p. 237).
- Floyd-Warshall se usa porque el problema pide muchos pares o porque el autor del problema limita V para que ese camino mínimo sea un trámite corto de codificar (p. 246).
- El libro incluye una tabla de decisión: elige BFS, Dijkstra, Bellman-Ford o Floyd según tamaño y tipo de pesos (tabla 4.4, p. 247).

## Trampas y errores típicos
- BFS no sirve en grafos con pesos distintos: un camino con más aristas puede pesar menos (p. 227).
- Dijkstra original con pesos negativos probablemente da WA, porque rompe el supuesto goloso (pp. 231-232).
- En la versión modificada hay que ignorar los pares desactualizados de la cola (la comprobación de distancia mayor) (p. 230).
- Con ciclo negativo el camino mínimo no está bien definido (p. 237).

## Problemas recomendados
- UVa 00336 - A Node Too Far (BFS)
- UVa 00439 - Knight Moves (BFS en tablero)
- Kattis shortestpath1 (Dijkstra estándar)
- UVa 00558 - Wormholes (ciclo negativo)
- UVa 11367 / Kattis fulltank - Full Tank? (grafo de estados)
- UVa 00821 - Page Hopping (Floyd-Warshall)
- UVa 11463 - Commandos (Floyd-Warshall)
