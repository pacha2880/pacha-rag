---
clave: laaksonen2020-cap30
libro: Laaksonen (2020). Competitive Programmer's Handbook
capitulo: 30 Sweep line algorithms
paginas: 275-280
tipo: libro-ficha
nivel: avanzado
temas: [Geometría, Barrido, Cápsula Convexa, Par Más Cercano]
ver_tambien: [laaksonen2020-cap29, laaksonen2020-cap3, laaksonen2020-cap4]
referencia: Laaksonen, A. Competitive Programmer's Handbook (versión consultada: borrador del 3 de julio de 2018). https://cses.fi/book/book.pdf
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Antti Laaksonen; no se reproduce su texto.
---

# Algoritmos de barrido: guía de coach

## Para quién y cuándo
Para quien ya conoce geometría básica (cap. 29), ordenar y conjuntos ordenados (cap. 4). El capítulo enseña a convertir un problema geométrico en eventos ordenados. La cápsula convexa es de nivel avanzado y aparece con frecuencia; el resto, de uso ocasional.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Idea del barrido: eventos ordenados por x o por y | avanzado | ordenar | p. 275 |
| Puntos de intersección de segmentos | avanzado | cap. 29, conjuntos | 30.1, pp. 276-277 |
| Par de puntos más cercano | avanzado | 30.1 | 30.2, pp. 277-278 |
| Cápsula convexa | avanzado | producto cruz | 30.3, pp. 278-280 |

## Señales de reconocimiento
- Si hay intervalos o puntos con tiempos de llegada y salida, y piden el máximo simultáneo → eventos ordenados, con contador (p. 275).
- Si piden saber si hay una intersección entre muchos segmentos → barrido con un conjunto ordenado de segmentos activos (p. 276).
- Si piden los dos puntos más próximos entre n puntos → barrido en O(n log n) (p. 277).
- Si piden el polígono convexo mínimo que contiene un conjunto de puntos → cápsula convexa (p. 278).
- Si piden el diámetro o los puntos extremos de una nube de puntos → empieza por la cápsula convexa **(adaptación)**.

## Consejos del autor
- La idea central es modelar la instancia como eventos que corresponden a puntos del plano y procesarlos en orden creciente de x o de y (p. 275).
- El ejemplo de los empleados en la oficina muestra la técnica más simple: dos eventos por persona, ordenar y llevar la cuenta (p. 275).
- En el barrido para intersecciones, solo hay que comparar segmentos que quedan vecinos en el conjunto activo (p. 276).
- El par más cercano se calcula en O(n log n) manteniendo un conjunto ordenado de los puntos cercanos (p. 277).
- La cápsula convexa se construye ordenando y recorriendo los puntos una vez (p. 278).

## Trampas y errores típicos
- Los empates en los eventos (misma coordenada) cambian el resultado si no decides el orden entre llegada y salida (p. 275) **(adaptación)**.
- Con puntos colineales, la cápsula convexa necesita una decisión explícita sobre si se incluyen (p. 279) **(adaptación)**.
- El capítulo no trae lista de problemas.
