---
clave: halim2020a-cap4-grafos-especiales
libro: Halim, Halim & Effendy (2020). Competitive Programming 4, Libro 1
capitulo: 4.6 Special Graphs (y 4.8 notas del capítulo)
paginas: 249-270
tipo: libro-ficha
nivel: avanzado
temas: [Grafos, DAG, Árboles, Emparejamiento Bipartito, Grafos Eulerianos, Programación Dinámica]
ver_tambien: [halim2020a-cap3-dp, halim2020a-cap4-recorridos, halim2020a-cap4-caminos-minimos, "Libro 2, flujo y emparejamiento"]
referencia: Halim, S., Halim, F. y Effendy, S. (2020). Competitive Programming 4: The Lower Bound of Programming Contests in the 2020s, Book 1. Edición de los autores (Lulu). https://cpbook.net
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Steven Halim, Felix Halim y Suhendry Effendy; no se reproduce su texto.
---

# Grafos especiales: guía de coach

## Para quién y cuándo
Para quien ya domina recorridos, caminos mínimos y DP, y quiere ver cuándo una propiedad del grafo permite algo más simple o más rápido. Cierra el Libro 1.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| DAG: caminos más cortos o largos, contar caminos, DP sobre DAG | avanzado | orden topológico, DP | 4.6.1, pp. 249-254 |
| Árboles: recorridos, diámetro, caminos | avanzado | DFS | 4.6.2, pp. 255-256 |
| Bipartito: emparejamiento máximo con camino aumentante | avanzado | DFS, bipartito | 4.6.3, pp. 257-259 |
| Eulerianos: comprobar y hallar el camino | avanzado | grados, DFS | 4.6.4, pp. 260-262 |
| Grafos especiales en concursos y notas del capítulo | avanzado | lo anterior | 4.6.5 y 4.8, pp. 263-270 |

## Señales de reconocimiento
- Si no hay ciclos y hay un orden natural entre estados → DP sobre un DAG (p. 249).
- Si es un árbol con n grande → solución lineal propia del árbol, no la del grafo general (p. 255).
- Si hay dos grupos y cada elemento solo se empareja con el otro grupo, con asignación uno a uno → emparejamiento máximo bipartito (p. 257).
- Si hay que recorrer todas las aristas exactamente una vez → grafo euleriano (p. 260).
- Si el tamaño de entrada es grande en un grafo especial → el autor del problema probablemente quiere la solución especializada, no la general (p. 249).

## Consejos del autor
- Frecuencia estimada, de mayor a menor: DAG, árbol, bipartito, euleriano (p. 249).
- DP sobre DAG o sobre árbol aparece como problema de IOI con frecuencia (p. 263).
- Todo ICPC debería saber bipartito además de DAG y árbol; domina el algoritmo de camino aumentante antes de ver flujo (p. 263).
- Los problemas eulerianos aparecen poco, pero cuando salen pueden ser el problema decisivo (p. 263).
- Los problemas nuevos de grafos casi nunca piden el algoritmo en forma pura: exigen modelar con ingenio, aprovechar propiedades de la entrada o combinar algoritmos (p. 270).
- Ejemplos de combinaciones: camino más largo en DAG con árbol de segmentos, o contraer SCC para obtener un DAG (p. 270).
- En ICPC, grafos más difíciles rara vez salen en regionales, pero cuando salen suelen ser los problemas decisivos (p. 270).
- Para ganar un regional hay que estudiar más grafos de los que cubre el libro (p. 270).

## Trampas y errores típicos
- Tratar un problema de DAG como grafo general: da TLE con entradas grandes (p. 249).
- Confundir camino euleriano (aristas) con hamiltoniano (vértices), que es NP-difícil (p. 260).
- Para IOI el libro marca qué partes están dentro del temario; úsalo para elegir qué estudiar primero (p. 194).

## Problemas recomendados
- Kattis mravi (camino más largo en DAG)
- UVa 00452 - Project Scheduling (camino más largo en DAG)
- UVa 00825 - Walking on the Safe Side (contar caminos en DAG)
- UVa 00590 - Always on the Run (DP sobre DAG con estado)
- UVa 00536 - Tree Recovery (árboles)
- UVa 11138 - Nuts and Bolts (emparejamiento bipartito puro)
- UVa 00291 - The House of Santa Claus (camino euleriano)
