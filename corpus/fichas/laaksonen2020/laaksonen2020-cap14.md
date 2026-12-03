---
clave: laaksonen2020-cap14
libro: Laaksonen (2020). Competitive Programmer's Handbook
capitulo: 14 Tree algorithms
paginas: 133-140
tipo: libro-ficha
nivel: avanzado
temas: [Árboles, DFS, Programación Dinámica sobre Árboles, Diámetro]
ver_tambien: [laaksonen2020-cap18, laaksonen2020-cap7, laaksonen2020-cap16, laaksonen2020-cap11-12]
referencia: Laaksonen, A. Competitive Programmer's Handbook (versión consultada: borrador del 3 de julio de 2018). https://cses.fi/book/book.pdf
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Antti Laaksonen; no se reproduce su texto.
---

# Algoritmos sobre árboles: guía de coach

## Para quién y cuándo
Para quien ya domina DFS (cap. 12) y ya hizo algo de DP (cap. 7). Es la puerta a DP sobre árboles y a las consultas de árboles (cap. 18). Los árboles aparecen en muchos problemas de nivel medio, así que léelo pronto.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Definiciones: raíz, hijos, padre, hojas, subárbol | inicial | cap. 11 | pp. 133-134 |
| Recorrido de árbol con DFS y DP sobre subárboles | avanzado | cap. 12, cap. 7 | 14.1, pp. 134-135 |
| Diámetro: por DP o con dos DFS | avanzado | 14.1 | 14.2, pp. 135-137 |
| Caminos más largos desde cada nodo | avanzado | 14.2 | 14.3, pp. 137-139 |
| Árboles binarios y recorridos | inicial | recursión | 14.4, pp. 139-140 |

## Señales de reconocimiento
- Si el grafo es conexo y tiene n nodos y n - 1 aristas → es un árbol, y hay un único camino entre cualquier par (p. 133).
- Si un problema sobre un árbol puede resolverse separadamente para cada subárbol → fija una raíz arbitraria y usa DP (p. 135).
- Si piden la distancia máxima entre dos nodos de un árbol → diámetro (p. 135).
- Si piden, para cada nodo, el camino más largo que parte de él → técnica de "todos los caminos más largos", también O(n) (p. 137).
- Si un recorrido en preorden e inorden determinan un árbol binario → se puede reconstruir (p. 139).
- Si hay que visitar el árbol sin volver al padre → pasa el padre como parámetro del DFS (p. 134).

## Consejos del autor
- Un enfoque general: enraiza el árbol de forma arbitraria y resuelve el problema para cada subárbol por separado (p. 135).
- El diámetro tiene dos métodos lineales, con DP y con dos DFS; elige el que te resulte más cómodo (pp. 135-137).
- En un árbol, el DFS no necesita arreglo de visitados si se pasa el padre; es más corto de escribir (p. 134).
- Para el cálculo de caminos más largos desde cada nodo, el diámetro es el máximo de esos valores (p. 137).
- El capítulo no trae consejos de entrenamiento más allá de estos patrones.

## Trampas y errores típicos
- Con DFS recursivo sobre un árbol que es una cadena de 10^5 nodos, la pila de recursión puede reventar **(adaptación)**.
- Cuidado con confundir la longitud del camino medida en aristas con la medida en nodos (p. 133) **(adaptación)**.
- En "caminos más largos desde cada nodo", el mejor camino del padre puede pasar justo por el nodo que consultas; por eso el libro guarda los dos mejores valores por nodo (p. 138).
- Preorden más inorden (o postorden más inorden) determinan un árbol binario; preorden más postorden no siempre (p. 140).
