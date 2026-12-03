---
clave: halim2020a-cap3
libro: Halim, Halim & Effendy (2020). Competitive Programming 4, Libro 1
capitulo: 3 Problem Solving Paradigms
paginas: 129-191
tipo: libro-ficha
nivel: mixto
temas: [Fuerza Bruta, Búsquedas y Ordenamientos, Algoritmos Golosos, Programación Dinámica, Estrategia]
referencia: Halim, S., Halim, F. y Effendy, S. (2020). Competitive Programming 4: The Lower Bound of Programming Contests in the 2020s, Book 1. Edición de los autores (Lulu). https://cpbook.net
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Steven Halim, Felix Halim y Suhendry Effendy; no se reproduce su texto.
---

# Paradigmas de resolución de problemas: guía de coach

## Para quién y cuándo
Para quien ya domina arreglos, ordenamiento y estructuras básicas (cap. 2) y quiere elegir entre cuatro enfoques. El autor lo nombra el capítulo que hay que dominar sí o sí. Léelo antes de grafos.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Búsqueda completa: iterativa, recursiva y trucos de poda | inicial | recursión | 3.2, pp. 130-147 |
| Búsqueda binaria y búsqueda binaria sobre la respuesta | inicial | arreglos ordenados | 3.3, pp. 148-154 (BSTA p. 150) |
| Greedy: ejemplos clásicos y cuándo arriesgarse | avanzado | ordenamiento, cola de prioridad | 3.4, pp. 155-163 |
| DP: estados y transiciones sobre un problema guía | avanzado | recursión, búsqueda completa | 3.5.1, pp. 164-172 |
| DP clásicos (sumas de rango, LIS, mochila, monedas, viajante) | avanzado | 3.5.1 | 3.5.2, pp. 173-183 |
| DP no clásicos y DP en contests | avanzado | 3.5.2 | 3.5.3-3.5.4, pp. 184-189 |
| Comparación de las cuatro técnicas | mixto | todo lo anterior | 3.7, p. 191 |

## Señales de reconocimiento
- Si pide listar todas las respuestas, o el espacio de búsqueda cabe en menos de unos 100 millones de operaciones → búsqueda completa (p. 143).
- Si el límite de tiempo es sospechosamente grande y hay mucho que podar → búsqueda completa con poda (p. 143).
- Si pide "el menor X tal que se pueda…" y, dado un X, comprobarlo es una simulación sencilla → búsqueda binaria sobre la respuesta (p. 150).
- Si dice "minimiza", "maximiza" o "cuenta de cuántas formas" → DP es candidato fuerte (p. 164).
- Si ordenar la entrada, o mantenerla en una cola de prioridad, deja ver una elección obvia → greedy; los clásicos son cambio de monedas especial, cobertura de intervalos y emparejamiento (p. 161).
- Si el greedy no es un clásico y n permite búsqueda completa o DP → usa esas, que son más seguras (p. 161).

## Consejos del autor
- En ICPC prueba primero la búsqueda completa: es corta, fácil de depurar y no da WA si está bien hecha. Estima antes si pasará el tiempo.
- Corre la búsqueda completa en casos chicos para ver patrones y para verificar la solución rápida (p. 130).
- Poda lo antes posible. Si ya optimizada sigue en TLE, cambia de enfoque (p. 143).
- Un greedy no clásico suele fallar con WA, no con TLE; en IOI, sin penalidad por WA, puede valer enviarlo para probar (p. 161).
- No memorices soluciones, salvo los greedy clásicos; interioriza el proceso de pensamiento (p. 191).
- Decir que sabes DP porque recuerdas los clásicos no cuenta; hay que saber definir estados (p. 187).
- Resuelve problemas recientes y lee sus editoriales (p. 187).
- Orden de prioridad de estudio sugerido: búsqueda completa, DP, greedy, divide y vencerás (p. 191).

## Problemas recomendados
- UVa 00441 - Lotto (búsqueda completa iterativa)
- UVa 00750 - 8 Queens Chess Problem (búsqueda completa recursiva)
- UVa 11057 - Exact Sum (búsqueda binaria)
- UVa 11935 - Through the Desert (búsqueda binaria sobre la respuesta, p. 150)
- UVa 10020 - Minimal Coverage (greedy, cobertura de intervalos)
- UVa 11292 - Dragon of Loowater (greedy)
- UVa 11450 - Wedding Shopping (DP guía del capítulo, p. 164)
- UVa 10684 - The Jackpot (DP, suma máxima de rango)
