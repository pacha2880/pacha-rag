---
clave: halim2020a-cap4-mst
libro: Halim, Halim & Effendy (2020). Competitive Programming 4, Libro 1
capitulo: 4.3 Minimum Spanning Tree (MST)
paginas: 215-222
tipo: libro-ficha
nivel: avanzado
temas: [Grafos, Árbol de Expansión Mínima, Union-Find, Algoritmos Golosos, Modelado]
ver_tambien: [halim2020a-cap2-propias, halim2020a-cap3-greedy, halim2020a-cap4-caminos-minimos, "Libro 2, árbol de Steiner"]
referencia: Halim, S., Halim, F. y Effendy, S. (2020). Competitive Programming 4: The Lower Bound of Programming Contests in the 2020s, Book 1. Edición de los autores (Lulu). https://cpbook.net
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Steven Halim, Felix Halim y Suhendry Effendy; no se reproduce su texto.
---

# Árbol de expansión mínima: guía de coach

## Para quién y cuándo
Para quien ya domina Union-Find, ordenamiento y cola de prioridad y busca el primer algoritmo de grafos pesados. Es una sección corta que combina varias herramientas previas. Nivel: el algoritmo clásico es asequible, pero reconocerlo disfrazado exige experiencia.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Qué es el MST y para qué sirve | inicial | grafos pesados | 4.3.1, pp. 215 |
| Algoritmo de Kruskal | avanzado | ordenar, Union-Find | 4.3.2, pp. 215-217 |
| Algoritmo de Prim | avanzado | cola de prioridad | 4.3.3, pp. 217-218 |
| Variantes: máximo, subgrafo, bosque, segundo mejor, minimax | avanzado | Kruskal o Prim | 4.3.4, pp. 218-220 |
| MST en concursos | avanzado | lo anterior | 4.3.5, pp. 221-222 |

## Señales de reconocimiento
- Si hay que conectar todos los puntos al menor costo total → MST (p. 215).
- Si el enunciado pide el costo de lo que sobra al quitar un MST, por ejemplo calles que se pueden cerrar → MST (UVa 11631, p. 222).
- Si pide el árbol de máximo peso → misma idea invirtiendo el orden (p. 218).
- Si el problema parece de otro tipo pero escoge aristas con un criterio goloso → sospecha de MST escondido (p. 221).

## Consejos del autor
- Para casi todos los problemas basta Kruskal o Prim; el autor prefiere Kruskal porque se enlaza con Union-Find (p. 221).
- Prim usa solo estructuras de librería: cola de prioridad y arreglo de booleanos (p. 221).
- La mayoría de problemas piden solo el costo único del MST, no el árbol, porque puede haber varios con el mismo costo (p. 221).
- La tendencia actual es redactar el problema sin que se note que es un MST; la habilidad de modelar el problema como grafo es lo importante (p. 221).
- Las variantes (subgrafo, bosque, segundo mejor, minimax) son raras (p. 221).
- Variantes más difíciles (Steiner, arborescencia, con grado restringido) requieren algoritmos más sofisticados (p. 221).

## Trampas y errores típicos
- Dar por hecho que el MST es único: el costo lo es, el árbol no (p. 215).
- Pedir imprimir el árbol cuando el juez no tiene checker: por eso los problemas piden solo el costo (p. 221).

## Problemas recomendados
- Kattis islandhopping (MST sobre grafo completo pequeño)
- UVa 11631 - Dark Roads
- UVa 11228 - Transportation System
- UVa 11747 - Heavy Cycle Edges
- UVa 01234 - Racing (máximo disfrazado)
- UVa 10842 - Traffic Flow (máximo)
