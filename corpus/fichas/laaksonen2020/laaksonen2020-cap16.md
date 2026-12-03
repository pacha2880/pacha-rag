---
clave: laaksonen2020-cap16
libro: Laaksonen (2020). Competitive Programmer's Handbook
capitulo: 16 Directed graphs
paginas: 149-156
tipo: libro-ficha
nivel: avanzado
temas: [Grafos Dirigidos, Orden Topológico, Programación Dinámica, Ciclos]
ver_tambien: [laaksonen2020-cap7, laaksonen2020-cap17, laaksonen2020-cap18, laaksonen2020-cap11-12]
referencia: Laaksonen, A. Competitive Programmer's Handbook (versión consultada: borrador del 3 de julio de 2018). https://cses.fi/book/book.pdf
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Antti Laaksonen; no se reproduce su texto.
---

# Grafos dirigidos: guía de coach

## Para quién y cuándo
Para quien ya conoce DFS y DP. El capítulo trata dos tipos especiales de grafos dirigidos: los acíclicos y los de sucesores (cada nodo con una sola arista saliente). Es de nivel avanzado, y el orden topológico más la DP sobre un grafo acíclico es de las ideas más reutilizables.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Orden topológico, y detección de ciclos con DFS | avanzado | DFS, cap. 12 | 16.1, pp. 149-151 |
| DP sobre grafos acíclicos: contar caminos, mínimos, máximos | avanzado | cap. 7, 16.1 | 16.2, pp. 151-154 |
| Caminos de sucesores: saltar k pasos rápido | avanzado | 16.2 | 16.3, pp. 154-155 |
| Detección de ciclos en grafos de sucesores | avanzado | 16.3 | 16.4, pp. 155-156 |

## Señales de reconocimiento
- Si hay dependencias entre tareas ("A debe ir antes que B") → orden topológico (p. 149).
- Si el grafo dirigido no tiene ciclos y piden contar caminos, el camino más corto o el más largo → DP en orden topológico (p. 151).
- Si cualquier problema de DP se puede dibujar como estados y transiciones → es un camino en un grafo acíclico dirigido (p. 153).
- Si cada nodo tiene exactamente una arista saliente y piden dónde se termina tras k pasos → saltos con preproceso en O(log k) (p. 154).
- Si piden detectar si hay ciclo y dónde empieza en un grafo de sucesores → método de Floyd, con O(1) de memoria (p. 155).
- Si el problema es "¿se puede ordenar?" y no existe un orden válido → el grafo tiene un ciclo (p. 149).

## Consejos del autor
- Un grafo con ciclo no admite orden topológico; la misma DFS que lo calcula revela el ciclo (p. 149).
- Las propiedades especiales de los grafos acíclicos y de los de sucesores permiten algoritmos eficientes (p. 149).
- Todo problema de DP puede verse como un grafo dirigido acíclico, lo que da otra manera de pensarlo (p. 153).
- El libro presenta dos formas de detectar ciclos en grafos de sucesores; la segunda ahorra memoria pero tiene la misma complejidad lineal (p. 155).
- Para evitar dudas con la DP, el cap. 7 es el prerrequisito natural (p. 151).

## Trampas y errores típicos
- Aplicar orden topológico a un grafo que puede tener ciclos sin detectarlo da resultados sin sentido (p. 149).
- En los grafos de sucesores, avanzar paso a paso cuesta O(k), que es lento si k es grande (p. 154).
