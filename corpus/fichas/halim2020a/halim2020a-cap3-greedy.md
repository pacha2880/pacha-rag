---
clave: halim2020a-cap3-greedy
libro: Halim, Halim & Effendy (2020). Competitive Programming 4, Libro 1
capitulo: 3.4 Greedy
paginas: 155-163
tipo: libro-ficha
nivel: avanzado
temas: [Algoritmos Golosos, Estrategia, Ordenamiento, Colas de Prioridad]
ver_tambien: [halim2020a-cap3-dp, halim2020a-cap4-mst, halim2020a-cap4-caminos-minimos, halim2020a-cap2-nolineales]
referencia: Halim, S., Halim, F. y Effendy, S. (2020). Competitive Programming 4: The Lower Bound of Programming Contests in the 2020s, Book 1. Edición de los autores (Lulu). https://cpbook.net
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Steven Halim, Felix Halim y Suhendry Effendy; no se reproduce su texto.
---

# Greedy: guía de coach

## Para quién y cuándo
Para quien ya maneja ordenamiento y colas de prioridad y quiere reconocer los problemas golosos clásicos. El autor es cauto: el greedy es fácil de codificar pero arriesgado de elegir, por eso conviene leerlo con la regla de decisión de la p. 161 a mano.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Condiciones para que un greedy funcione | avanzado | recursión, DP básica | 3.4, p. 155 |
| Cambio de monedas, versión golosa (monedas especiales) | inicial | ninguno | 3.4.1, pp. 155-156 |
| Balanceo de carga (UVa 00410 - Station Balance) | avanzado | ordenar | 3.4.1, pp. 156-157 |
| Cobertura de intervalos (UVa 10020, Kattis grass) | avanzado | ordenar | 3.4.1, pp. 157-159 |
| Emparejamiento goloso bipartito y greedy con cola de prioridad | avanzado | cola de prioridad | 3.4.1, pp. 159-160 |
| Greedy en concursos y regla de decisión | avanzado | todo lo anterior | 3.4.2, pp. 161-163 |

## Señales de reconocimiento
- Si ordenar la entrada (o mantenerla en una cola de prioridad si cambia) deja ver una elección obvia → candidato a greedy (p. 161).
- Si el problema es uno de los clásicos: cambio de monedas especial, balanceo de carga especial, cobertura de intervalos, emparejamiento goloso o greedy con cola de prioridad → greedy (p. 161).
- Si n es lo bastante pequeño para búsqueda completa o DP → usa esos, que garantizan la respuesta (p. 161).
- Si n es demasiado grande incluso para la mejor búsqueda completa o DP → ahí sí un greedy (p. 161).
- Si es un MST o un camino mínimo con pesos no negativos → los algoritmos que el libro presenta (Kruskal, Prim, Dijkstra) son golosos (p. 161).

## Consejos del autor
- Un greedy exige dos propiedades: subestructura óptima y la propiedad golosa; el autor reconoce que probar la segunda en pleno concurso es difícil o poco rentable (p. 155).
- Memoriza las soluciones de los greedy clásicos; es la excepción a su consejo general de no memorizar (p. 161).
- Un greedy no clásico es arriesgado; suele fallar con WA y no con TLE (p. 161).
- Los problemas golosos nuevos son difíciles de inventar, así que hay menos que de búsqueda completa o DP; por eso insiste en los clásicos (p. 161).
- Los autores de problemas ponen cotas ambiguas a propósito para que no se deduzca el algoritmo solo del tamaño de la entrada (p. 161).
- En IOI no hay penalidad por WA: si el greedy se escribe rápido, puede valer probarlo enviándolo (p. 161).
- Antes de arriesgar un greedy, intenta justificar por qué la elección local no necesita reconsiderarse, por ejemplo con un contraejemplo pequeño que pruebes a mano (adaptación).

## Trampas y errores típicos
- Un greedy que pasa los ejemplos y falla en casos ocultos: típico del greedy no clásico, que produce WA (p. 161).
- Aplicar el cambio de monedas goloso a cualquier conjunto de denominaciones: el libro lo limita al caso especial; en general se necesita DP, sección 3.5.2 (p. 155).
- Elegir greedy solo por parecer simple cuando n permitía búsqueda completa o DP, más seguras (p. 161).

## Problemas recomendados
- UVa 10020 - Minimal Coverage (cobertura de intervalos)
- UVa 11369 - Shopaholic
- UVa 12673 - Football
- Kattis ballotboxes / UVa 12390 (greedy con cola de prioridad)
- UVa 10656 - Maximum Sum (II)
- UVa 11491 - Erasing and Winning
- UVa 11292 - Dragon of Loowater (emparejamiento goloso)
- UVa 00410 - Station Balance (balanceo de carga)
