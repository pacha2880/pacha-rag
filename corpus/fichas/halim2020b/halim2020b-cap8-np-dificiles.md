---
clave: halim2020b-cap8-np-dificiles
libro: Halim, Halim & Effendy (2020). Competitive Programming 4, Libro 2
capitulo: 8 More Advanced Topics (8.6 NP-hard/complete Problems)
paginas: 441-464
tipo: libro-ficha
nivel: experto
temas: [NP-difícil, Búsqueda Completa, Programación Dinámica, Estrategia, Grafos]
ver_tambien: [halim2020b-cap8-busqueda-avanzada, halim2020b-cap8-dp-avanzada, halim2020b-cap8-flujo-emparejamiento]
referencia: Halim, S., Halim, F. y Effendy, S. (2020). Competitive Programming 4: The Lower Bound of Programming Contests in the 2020s, Book 2. Edición de los autores (Lulu). https://cpbook.net
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Steven Halim, Felix Halim y Suhendry Effendy; no se reproduce su texto.
---

# Problemas NP-difíciles en concursos: guía de coach

## Para quién y cuándo
Para quien ya sabe búsqueda completa, DP con bitmask y flujo, y quiere reconocer cuándo un problema es NP-difícil para no perder tiempo buscando una solución polinomial. El autor pone este tema en el capítulo 8 porque la teoría de NP-completitud suele verse en los últimos años de la carrera y muchos competidores jóvenes no la conocen.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Preliminares y la decisión que se debe tomar | avanzado | complejidad | 8.6.1, p. 441 |
| Pseudopolinomial: mochila, subset-sum, cambio de monedas | avanzado | DP clásica | 8.6.2, pp. 442-443 |
| Viajante (TSP) y camino/ciclo hamiltoniano | experto | DP con bitmask | 8.6.3-8.6.4, pp. 443-446 |
| Camino más largo | avanzado | grafos | 8.6.5, pp. 446-447 |
| Conjunto independiente máximo y cobertura de vértices mínima | experto | flujo, emparejamiento | 8.6.6, pp. 447-453 |
| Cobertura de conjuntos y de caminos | experto | bitmask, MCBM | 8.6.7-8.6.8, pp. 453-455 |
| SAT y árbol de Steiner | experto | SCC, MST | 8.6.9-8.6.10, pp. 455-459 |
| Coloreo de grafos y cobertura de cliques | experto | DP sobre subconjuntos | 8.6.11-8.6.12, pp. 459-461 |
| Otros y resumen en tablas | mixto | lo anterior | 8.6.13-8.6.14, pp. 461-464 |

## Señales de reconocimiento
- Si el enunciado dice "maximiza" o "minimiza" y se parece a un problema clásico NP-difícil → pregunta primero qué tan pequeña es la entrada (p. 441).
- Si la entrada es de unos 10 u 11 elementos (permutaciones) o 20 o 21 (subconjuntos) → no busques solución polinomial; programa la mejor búsqueda completa con poda, o DP si hay subproblemas repetidos (p. 441).
- Si la entrada es mayor → relee el enunciado buscando una condición sutil que convierta el caso general en uno especial polinomial (p. 441).
- Si el grafo es acíclico, un árbol o bipartito → muchos de estos problemas se vuelven polinomiales (tabla de casos especiales, p. 462).
- Si es 2-SAT → reducción a componentes fuertemente conexas (p. 462).
- Si es una mochila de tamaño intermedio → meet in the middle en vez de DP (p. 462).

## Consejos del autor
- Familiarizarse con esta clase evita perder tiempo buscando una solución polinomial que probablemente no existe (p. 480).
- En concurso casi nunca se pide el caso general: se piden instancias pequeñas o casos especiales (p. 480).
- La aproximación y la búsqueda local rara vez sirven, porque casi todos los problemas piden la respuesta exacta (p. 441).
- Agranda tu lista de problemas NP-difíciles conocidos, porque suelen venir disfrazados con otra historia (p. 441).
- Las tablas de 8.6.14 resumen, por problema, las soluciones exponenciales y los casos especiales polinomiales; úsalas como lista de repaso (p. 462).
- Mochila 0-1, subset-sum y cambio de monedas con DP solo funcionan si el parámetro pseudopolinomial es pequeño (p. 442).

## Trampas y errores típicos
- Memoizar un parámetro grande de mochila da MLE: la DP depende de que n multiplicado por ese parámetro sea manejable (p. 442).
- Creer que el problema es polinomial cuando es NP-difícil quema tiempo de concurso (p. 480).

## Problemas recomendados
- Kattis equalsumseasy (partición con bitmask)
- UVa 00989 - Su Doku
- UVa 12455 - Bars (subset-sum)
- UVa 01098 - Robots on Ice (hamiltoniano; meet in the middle)
- UVa 01347 - Tour (TSP bitónico)
- UVa 01096 - The Islands
- Kattis flowfree
