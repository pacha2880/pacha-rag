---
clave: halim2020b-cap8-busqueda-avanzada
libro: Halim, Halim & Effendy (2020). Competitive Programming 4, Libro 2
capitulo: 8 More Advanced Topics (8.1 Overview, 8.2 More Advanced Search Techniques)
paginas: 401-410
tipo: libro-ficha
nivel: avanzado
temas: [Búsqueda Completa, Bitmask, Grafos, BFS, Meet in the Middle]
ver_tambien: [halim2020b-cap8-dp-avanzada, halim2020b-cap8-np-dificiles, halim2020a-cap3]
referencia: Halim, S., Halim, F. y Effendy, S. (2020). Competitive Programming 4: The Lower Bound of Programming Contests in the 2020s, Book 2. Edición de los autores (Lulu). https://cpbook.net
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Steven Halim, Felix Halim y Suhendry Effendy; no se reproduce su texto.
---

# Búsqueda completa avanzada: guía de coach

## Para quién y cuándo
Para quien ya domina la búsqueda completa del cap. 3 y el BFS/Dijkstra de grafos y se estanca en problemas que dan TLE con la solución ingenua. El capítulo 8 completo es para equipos que pelean los problemas difíciles; el autor lo presenta como la parte "más dura" de los capítulos 3 y 4, separada para no asustar a los nuevos.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Visión del capítulo 8 y cómo leerlo | inicial | ninguno | 8.1, p. 401 |
| Retroceso con bitmask | avanzado | bitmask, recursión | 8.2.1, pp. 402-405 |
| Búsqueda en espacio de estados con BFS o Dijkstra | avanzado | BFS, Dijkstra | 8.2.2, pp. 405-407 |
| Meet in the middle (búsqueda bidireccional) | experto | 8.2.2 | 8.2.3, pp. 407-410 |

## Señales de reconocimiento
- Si hay un conjunto pequeño de banderas booleanas por estado → bitmask para representarlo y acelerar el retroceso (p. 402).
- Si el grafo no se ve en el enunciado y los vértices son estados complejos (pares, ternas, cuaternas) → búsqueda en espacio de estados, con BFS si es sin pesos y Dijkstra si tiene pesos (p. 405).
- Si los estados no se convierten fácil en índices → usa un mapa con pares o tuplas como clave para las distancias, con algo más de costo (p. 405).
- Si conoces origen y destino en un grafo implícito enorme → busca desde ambos lados y encuéntralos a medio camino (p. 407).
- Si la respuesta máxima es pequeña (el libro usa profundidad 5 en un ejemplo) → profundidad limitada desde cada extremo (p. 407).
- "Meet in the middle" no siempre es BFS bidireccional; puede ser buscar en dos mitades del problema (p. 407).

## Consejos del autor
- El autor pide no memorizar soluciones, sino entender las ideas clave que sirven en otros problemas (p. 401).
- Lee el capítulo en orden: las secciones están pensadas para después del material anterior (p. 401).
- Para estas secciones críticas en tiempo, prefiere código C++ rápido para pasar el límite (p. 405).
- Dominar el capítulo 8 y los temas raros del 9 es importante para quien aspire a rendir muy bien en concursos reales (p. 480).

## Trampas y errores típicos
- Usar el arreglo de distancias normal no sirve cuando el estado es complejo; hay que guardar distancias por estado (p. 405).
- Un BFS sobre el espacio de estados completo puede ser demasiado lento; el libro muestra un caso que tarda minutos (p. 407).

## Problemas recomendados
- UVa 00711 - Dividing up (retroceso con poda)
- UVa 10047 - The Monocycle (estado: fila, columna, dirección, color)
- UVa 00321 - The New Villa
- UVa 11212 - Editing a Book (meet in the middle)
- UVa 00658 - It's not a Bug, it's a Feature! (estado con bitmask)
- Kattis keyboard / UVa 01600 - Patrol Robot
