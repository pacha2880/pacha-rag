---
clave: carvajal2016-cap9
libro: Carvajal Yucra et al. (2016). Introducción en C++ a la Programación Competitiva (Capítulo Estudiantil ACM-ICPC UMSA, Bolivia)
capitulo: 9 Algoritmos ++
paginas: 127-134
tipo: libro-ficha
nivel: mixto
temas: [Grafos, Árbol de expansión mínima, Camino más corto, Puentes, Componentes conexas]
ver_tambien: [carvajal2016-cap8, carvajal2016-cap7]
referencia: Carvajal Yucra, O. G., Castillo Gúzman, R. J., Charca Flores, D. A., Espinoza Argollo, B. F., Gonzales Velasquez, B. H., Mazuelos Rabaza, G. A., Rengel Sempértegui, A. P. y Troche Venegas, R. (2016). Introducción en C++ a la Programación Competitiva. Capítulo Estudiantil ACM-ICPC UMSA, La Paz, Bolivia. Licencia CC BY-NC-SA
derechos: Resumen y guía de lectura propios, con palabras propias y números de página para ir al original. La obra original es de sus autores y tiene licencia CC BY-NC-SA; este resumen se comparte con la misma licencia (CC BY-NC-SA 4.0).
---

# Algoritmos clásicos de grafos: guía de coach

## Para quién y cuándo
Para después del capítulo 8 y de Union-Find. El árbol de expansión mínima y el camino más corto son nivel inicial a medio; puentes, puntos de articulación y componentes fuertemente conexas son ya nivel avanzado.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Árbol de expansión mínima con Kruskal | inicial | Union-Find, ordenar | 9.1, pp. 127-129 |
| Camino más corto desde un nodo con Dijkstra | inicial | lista de adyacencia, cola de prioridad | 9.2, pp. 129-131 |
| Puntos de articulación y puentes | avanzado | DFS | 9.3, pp. 131-132 |
| Componentes conexas y fuertemente conexas | avanzado | DFS | 9.4, pp. 132-134 |

## Señales de reconocimiento
- Si hay que conectar todos los nodos al menor costo total → árbol de expansión mínima; el libro observa que n nodos necesitan n-1 arcos (9.1).
- Si piden la distancia mínima desde un origen en un grafo con pesos no negativos → Dijkstra (9.2); el libro lo presenta como una técnica greedy. (adaptación al marcar la restricción de pesos)
- Si preguntan qué nodo o arco, al eliminarlo, desconecta la red → puntos de articulación o puentes (9.3).
- Si en un grafo dirigido preguntan qué nodos se alcanzan mutuamente → componentes fuertemente conexas (9.4).
- Si necesitas la distancia a todos los nodos desde uno solo → una sola corrida de Dijkstra sirve (p. 131).

## Consejos del autor
- Revisa Union-Find antes de Kruskal: el algoritmo depende de él (p. 127). El libro dice "capítulo 6", pero Union-Find está en el capítulo 7.
- Kruskal y Prim son los dos algoritmos más conocidos de árbol de expansión; el libro solo desarrolla el primero (p. 127).
- Una forma de hallar las componentes fuertemente conexas es hacer DFS, invertir los arcos y volver a hacer DFS, en el orden que explica el libro (p. 133).
- En lugar de enumerar los vértices al terminar el DFS, se pueden ir metiendo en una pila (p. 134).

## Trampas y errores típicos
- Dijkstra del libro usa 1 000 000 000 como infinito: ese valor debe superar cualquier distancia posible del problema (p. 130).
- Un grafo sin puntos de articulación es biconexo (p. 131); si el problema pide eso, revisa estas definiciones antes de codificar.
- El grafo debe ser conexo para que exista árbol de expansión; si no lo es, el problema cambia. (adaptación)
