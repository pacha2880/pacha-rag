---
clave: halim2020b-cap9-geometria-ia-clasicos
libro: Halim, Halim & Effendy (2020). Competitive Programming 4, Libro 2
capitulo: 9 Rare Topics (9.6 Tower of Hanoi, 9.7 Matrix Chain Multiplication, 9.18 Art Gallery, 9.19 Closest Pair, 9.20 A* e IDA*, 9.21 Pancake Sorting, 9.22 Egg Dropping)
paginas: 496-498, 546-557
tipo: libro-ficha
nivel: experto
temas: [Problemas Clásicos, Geometría, Búsqueda, Programación Dinámica, Divide y Vencerás]
ver_tambien: [halim2020b-cap7-poligonos-hull, halim2020b-cap8-busqueda-avanzada, halim2020b-cap8-dp-avanzada]
referencia: Halim, S., Halim, F. y Effendy, S. (2020). Competitive Programming 4: The Lower Bound of Programming Contests in the 2020s, Book 2. Edición de los autores (Lulu). https://cpbook.net
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Steven Halim, Felix Halim y Suhendry Effendy; no se reproduce su texto.
---

# Problemas clásicos raros: geometría, búsqueda informada y acertijos

## Para quién y cuándo
Para quien ya cubrió los capítulos 1 a 8 y quiere cerrar huecos con acertijos clásicos. Según el autor, varios de estos temas son "extremadamente raros"; trátalos como lectura de enriquecimiento, no de prioridad.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Torres de Hanói | avanzado | recursión | 9.6, p. 496 |
| Multiplicación de cadena de matrices (DP clásica) | avanzado | DP de intervalos | 9.7, pp. 497-498 |
| Problema de la galería de arte | experto | polígonos del cap. 7 | 9.18, p. 546 |
| Par de puntos más cercano | experto | divide y vencerás, geometría | 9.19, p. 547 |
| A* e IDA* (búsqueda informada) | experto | búsqueda de espacio de estados | 9.20, pp. 548-550 |
| Ordenar panqueques | experto | búsqueda, greedy | 9.21, pp. 551-553 |
| Acertijo de los huevos | experto | DP | 9.22, pp. 554-557 |

## Señales de reconocimiento
- Si piden mover discos entre tres clavijas o una recurrencia con esa forma → Hanói; el libro lo trata como problema de patrón o fórmula recursiva (p. 496).
- Si hay que parentizar un producto de matrices para minimizar el costo, o dividir un intervalo en dos partes en todas las formas posibles → DP sobre subarreglos (p. 497).
- Si piden cuántas cámaras cubren un polígono, o vigilancia de un polígono → galería de arte; los ejercicios del libro usan convexidad y corte de polígonos (p. 546).
- Si hay muchos puntos y se pide la menor distancia entre dos → par más cercano clásico (p. 547).
- Si es un puzzle de piezas deslizantes como el 8-puzzle o el 15-puzzle → IDA* (p. 548).
- Si se prueba la resistencia con un número limitado de huevos o globos → acertijo de los huevos, con DP (p. 554).

## Consejos del autor
- El autor lista cada tema de este bloque como raro o extremadamente raro (tabla 9.1, p. 482).
- Cuando aparece uno, quien ya lo conoce gana tiempo frente a quien tiene que derivarlo (p. 481).
- Varios de estos problemas ya se pueden resolver con técnicas de capítulos anteriores, por ejemplo la DP de intervalos o el divide y vencerás (p. 481).
- Para IDA* hay una conexión con la búsqueda de profundidad limitada que aparece en cuadrículas 2D (p. 336).
- Para huevos, el libro pide probar todas las respuestas posibles y compara con un coeficiente binomial (p. 557).

## Trampas y errores típicos
- Para el par más cercano, un ejercicio señala cuidar los errores de precisión en la versión difícil (p. 547).
- La versión de panqueques que piden los problemas suele ser la voraz (p. 553).

## Problemas recomendados
- UVa 10017 - The Never Ending Towers of Hanoi
- UVa 00348 - Optimal Array Multiplication Sequence
- UVa 10078 - The Art Gallery
- UVa 10245 - The Closest Pair Problem
- UVa 00652 - Eight (IDA*)
- UVa 00120 - Stacks of Flapjacks
- UVa 10934 - Dropping Water Balloons
