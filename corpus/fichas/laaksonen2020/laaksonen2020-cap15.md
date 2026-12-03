---
clave: laaksonen2020-cap15
libro: Laaksonen (2020). Competitive Programmer's Handbook
capitulo: 15 Spanning trees
paginas: 141-148
tipo: libro-ficha
nivel: mixto
temas: [Grafos, Árbol Generador Mínimo, Union-Find, Kruskal, Prim]
ver_tambien: [laaksonen2020-cap13, laaksonen2020-cap18, laaksonen2020-cap6]
referencia: Laaksonen, A. Competitive Programmer's Handbook (versión consultada: borrador del 3 de julio de 2018). https://cses.fi/book/book.pdf
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Antti Laaksonen; no se reproduce su texto.
---

# Árboles generadores: guía de coach

## Para quién y cuándo
Para quien ya conoce los recorridos de grafos y el greedy. Kruskal es de nivel inicial a avanzado, y union-find (conjuntos disjuntos) se vuelve una herramienta de uso general que reaparece en muchos problemas. Conviene leerlo después de caminos mínimos.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Qué es un árbol generador y uno mínimo | inicial | cap. 11 | pp. 141-142 |
| Algoritmo de Kruskal | inicial | ordenar, union-find | 15.1, pp. 142-145 |
| Estructura union-find | avanzado | arreglos | 15.2, pp. 145-147 |
| Algoritmo de Prim | avanzado | cola de prioridad, cap. 13 | 15.3, pp. 147-148 |

## Señales de reconocimiento
- Si hay que conectar todos los nodos con el menor costo total → árbol generador mínimo (p. 142).
- Si el grafo está dado como lista de aristas con pesos → Kruskal ordena las aristas y las agrega (p. 142).
- Si en cualquier momento necesitas saber si dos elementos pertenecen al mismo conjunto, o unir dos conjuntos → union-find (p. 145).
- Si el grafo es denso y se da por vecinos → Prim, con la misma complejidad que Dijkstra (p. 147).
- Si el problema lo permite, calcular el componente conexo dinámico con uniones → union-find (p. 145).

## Consejos del autor
- Kruskal funciona con la lista de aristas ordenada; su complejidad es O(m log n) después de ordenar (p. 144).
- Prim y Kruskal son ambos eficientes en la práctica y la elección es cuestión de gusto, pero la mayoría de los competidores usa Kruskal (p. 148).
- Un árbol generador mínimo no es siempre único (pp. 141-142).
- La estructura union-find se puede mantener eficiente uniendo siempre el conjunto menor al mayor; así las cadenas quedan de longitud logarítmica (p. 147).
- El capítulo no trae consejos de entrenamiento adicionales.

## Trampas y errores típicos
- Una versión ingenua que busque conectividad con DFS en cada arista tendría O(n + m) por consulta y sería demasiado lenta; por eso se necesita union-find (p. 145).
- Sin la regla de unir el menor al mayor, las cadenas del union-find pueden crecer y la estructura se vuelve lenta (p. 147).
- Si el grafo no es conexo, no existe árbol generador y el algoritmo no llega a n - 1 aristas **(adaptación)**.
