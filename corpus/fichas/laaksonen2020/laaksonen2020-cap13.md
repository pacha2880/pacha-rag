---
clave: laaksonen2020-cap13
libro: Laaksonen (2020). Competitive Programmer's Handbook
capitulo: 13 Shortest paths
paginas: 123-132
tipo: libro-ficha
nivel: mixto
temas: [Grafos, Caminos Mínimos, Dijkstra, Bellman-Ford, Floyd-Warshall]
ver_tambien: [laaksonen2020-cap11-12, laaksonen2020-cap16, laaksonen2020-cap15, laaksonen2020-cap4]
referencia: Laaksonen, A. Competitive Programmer's Handbook (versión consultada: borrador del 3 de julio de 2018). https://cses.fi/book/book.pdf
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Antti Laaksonen; no se reproduce su texto.
---

# Caminos mínimos: guía de coach

## Para quién y cuándo
Después de BFS y DFS (caps. 11-12) y de la cola de prioridad (cap. 4). Dijkstra y Floyd-Warshall son de nivel inicial; Bellman-Ford y detectar ciclos negativos son de nivel avanzado. Es una de las familias más frecuentes en regionales.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Bellman-Ford, ciclos negativos, versión con cola (SPFA) | avanzado | grafos, caps. 11-12 | 13.1, pp. 123-126 |
| Dijkstra con cola de prioridad | inicial | cola de prioridad (cap. 4) | 13.2, pp. 126-129 |
| Floyd-Warshall: todas las parejas | inicial | matriz de adyacencia | 13.3, pp. 129-132 |

## Señales de reconocimiento
- Si el grafo no tiene pesos → BFS basta (p. 123).
- Si hay pesos y ninguno es negativo, y el grafo es grande → Dijkstra (p. 126).
- Si hay aristas con peso negativo → Bellman-Ford; además detecta ciclos negativos (p. 123).
- Si hay que dar la distancia entre todas las parejas y n es pequeño (el libro dice que el cúbico debe ser aceptable) → Floyd-Warshall (p. 132).
- Si el grafo es pequeño y solo necesitas un camino → Floyd-Warshall puede ser buena opción por lo corto de escribir (p. 132).
- Si el enunciado habla de "costo mínimo" o "tiempo más corto" sobre una red → camino mínimo (p. 123).

## Consejos del autor
- Para grafos sin pesos, usa BFS; los algoritmos de este capítulo son para grafos ponderados (p. 123).
- Bellman-Ford es O(nm), más lento pero admite pesos negativos; Dijkstra es O(n + m log m) pero no admite pesos negativos (pp. 124, 126-128).
- Se puede cortar Bellman-Ford apenas una ronda no mejora ningún valor (p. 124).
- La variante con cola (SPFA) suele ser rápida, pero hay entradas que la dejan tan lenta como el original; no te confíes (p. 125).
- Para que Dijkstra use la cola de prioridad estándar de C++, que saca el mayor, guarda distancias negativas (p. 128).
- El libro no explica cómo mantener la ruta del camino en detalle; si el enunciado pide el camino, guarda el nodo previo por separado **(adaptación)**.

## Trampas y errores típicos
- Dijkstra con aristas negativas da resultados incorrectos (p. 126).
- En la cola de Dijkstra puede haber varias copias de un mismo nodo; solo se procesa la de menor distancia (p. 128).
- Con un ciclo negativo alcanzable, la distancia mínima no está definida (pp. 123, 125).
- Floyd-Warshall es cúbico: no sirve con n de miles (p. 132).
