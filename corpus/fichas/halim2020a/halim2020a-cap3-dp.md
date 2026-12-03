---
clave: halim2020a-cap3-dp
libro: Halim, Halim & Effendy (2020). Competitive Programming 4, Libro 1
capitulo: 3.5 Dynamic Programming
paginas: 164-190
tipo: libro-ficha
nivel: avanzado
temas: [Programación Dinámica, Recursión, Estrategia, Estados y Transiciones]
ver_tambien: [halim2020a-cap3-busqueda-completa, halim2020a-cap3-greedy, halim2020a-cap4-grafos-especiales, "Libro 2, DP con bitmask y optimizaciones"]
referencia: Halim, S., Halim, F. y Effendy, S. (2020). Competitive Programming 4: The Lower Bound of Programming Contests in the 2020s, Book 1. Edición de los autores (Lulu). https://cpbook.net
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Steven Halim, Felix Halim y Suhendry Effendy; no se reproduce su texto.
---

# Programación dinámica: guía de coach

## Para quién y cuándo
Para quien ya domina búsqueda completa con recursión y quiere aprender a decidir estados y transiciones. El autor la llama la técnica más difícil de los cuatro paradigmas; antes de leerla, asegúrate de haber estudiado lo anterior. En los años noventa dominar DP bastaba para ser "rey de los concursos"; hoy se considera un requisito básico.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Idea y problema guía (UVa 11450 - Wedding Shopping) | avanzado | búsqueda completa recursiva | 3.5.1, pp. 164-170 |
| Arriba-abajo (con memoria) frente a abajo-arriba, y cómo mostrar la solución | avanzado | lo anterior | 3.5.1, pp. 171-173 |
| Clásicos: suma máxima de rango en 1D y 2D | inicial | sumas de prefijo | 3.5.2, pp. 173-175 |
| Clásicos: subsecuencia creciente más larga, mochila 0-1, cambio de monedas | inicial | 3.5.1 | 3.5.2, pp. 176-181 |
| Clásico: viajante (TSP) con máscara de bits, n pequeño | avanzado | máscaras de bits | 3.5.2, pp. 182-183 |
| DP no clásicos | avanzado | 3.5.2 | 3.5.3, pp. 184-186 |
| DP en concursos y listas de ejercicios | avanzado | todo lo anterior | 3.5.4, pp. 187-189 |

## Señales de reconocimiento
- Si dice "minimiza", "maximiza" o "cuenta de cuántas formas" → DP es candidato fuerte (p. 164).
- Si la solución de búsqueda completa recursiva repite los mismos subproblemas → DP como búsqueda con memoria (pp. 164, 171).
- Si el problema pide suma máxima de un tramo de un arreglo → clásico de suma de rango (p. 173).
- Si el problema pide la subsecuencia creciente más larga → el libro usa por defecto la solución O(n log k), que no es DP (p. 176; prefacio, p. xxiii).
- Si cada objeto se toma o se deja con un presupuesto limitado → mochila 0-1 (p. 179).
- Si hay que visitar todas las ciudades con n alrededor de 17 a 19 → TSP con DP sobre bits (p. 12, tabla 1.4; p. 182).
- Si el grafo no tiene ciclos o las transiciones tienen orden → piensa en DP sobre un DAG, sección 4.6.1 (p. 249).

## Consejos del autor
- Las habilidades clave son decidir los estados del problema y las transiciones entre subproblemas (p. 164).
- Si eres nuevo en DP, piénsalo como búsqueda recursiva "inteligente" con memoria (p. 164).
- Casi todos los problemas de concurso piden solo el valor óptimo, no la solución misma; algunos más difíciles piden reconstruirla (p. 164).
- Arriba-abajo o abajo-arriba es muchas veces cuestión de gusto; en problemas difíciles uno puede ser mejor, y la tabla 3.2 de la p. 172 compara ventajas y desventajas.
- No digas que sabes DP si solo recuerdas los clásicos; hay que saber definir estados (p. 187).
- Los clásicos casi nunca aparecen puros en concursos actuales; solo como parte de problemas más grandes (pp. 184, 187).
- Para mantenerte al día, resuelve problemas recientes y lee sus editoriales (p. 187).

## Trampas y errores típicos
- Memoria insuficiente: con M estados la versión con tabla necesita espacio O(M) y puede dar MLE en problemas difíciles (p. 172).
- La complejidad pseudo-polinomial de mochila y cambio de monedas es demasiado lenta si el valor total es grande (p. 191).

## Problemas recomendados
- UVa 11450 - Wedding Shopping (DP guía, p. 164)
- UVa 10684 - The Jackpot (suma máxima de rango)
- UVa 00481 - What Goes Up? (subsecuencia creciente con reconstrucción)
- UVa 10130 - SuperSale (mochila 0-1 básica)
- UVa 00674 - Coin Change (cambio de monedas)
- UVa 10003 - Cutting Sticks (DP no clásico)
- UVa 10943 - How do you add? (DP no clásico, 3.5.3)
- Kattis beepers (TSP con DP)
