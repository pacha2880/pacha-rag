---
clave: laaksonen2020-cap9
libro: Laaksonen (2020). Competitive Programmer's Handbook
capitulo: 9 Range queries
paginas: 83-94
tipo: libro-ficha
nivel: mixto
temas: [Estructuras de Datos, Consultas de Rango, Árbol de Segmentos, Sumas Prefijas]
ver_tambien: [laaksonen2020-cap28, laaksonen2020-cap18, laaksonen2020-cap10, laaksonen2020-cap27]
referencia: Laaksonen, A. Competitive Programmer's Handbook (versión consultada: borrador del 3 de julio de 2018). https://cses.fi/book/book.pdf
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Antti Laaksonen; no se reproduce su texto.
---

# Consultas de rango: guía de coach

## Para quién y cuándo
Capítulo central. Lo necesitas en cuanto un problema tenga muchas consultas sobre un arreglo. Las sumas prefijas son de primer año; el árbol de Fenwick y el árbol de segmentos separan a los equipos que resuelven tres o cuatro problemas de los que resuelven seis o más. Después de leerlo, sigue con el cap. 28 si necesitas actualizaciones de rango.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Idea de las consultas de rango y por qué la solución ingenua no alcanza | inicial | cap. 2 | p. 83 |
| Sumas prefijas, versión bidimensional | inicial | arreglos | 9.1, pp. 84-85 |
| Mínimos con tabla dispersa (sparse table) | avanzado | 9.1 | 9.1, pp. 85-86 |
| Árbol indexado binario (Fenwick) | avanzado | bits (cap. 10) | 9.2, pp. 86-89 |
| Árbol de segmentos | avanzado | recursión, 9.2 | 9.3, pp. 89-93 |
| Compresión de índices; actualizaciones de rango con arreglo de diferencias | avanzado | 9.2 o 9.3 | 9.4, pp. 93-94 |

## Señales de reconocimiento
- Si hay muchas consultas de suma y el arreglo nunca cambia → sumas prefijas (p. 84).
- Si hay muchas consultas de mínimo o máximo y el arreglo no cambia → tabla dispersa, respuesta en O(1) tras un preproceso n log n (p. 85).
- Si hay consultas de suma y actualizaciones de un valor → Fenwick o árbol de segmentos, ambos O(log n) por operación (p. 86).
- Si la consulta es otra operación (mínimo, máximo, mcd, and, or, xor) con actualizaciones → árbol de segmentos (p. 92).
- Si las consultas son sobre rectángulos → sumas prefijas en 2D (p. 85).
- Si el índice llega a 10^9 pero solo se usan pocos valores → compresión de índices (p. 93).
- Si hay que sumar a un rango y leer valores sueltos → arreglo de diferencias con Fenwick o árbol de segmentos (p. 94).

## Consejos del autor
- El Fenwick solo sirve directamente para sumas y es más fácil de escribir; el árbol de segmentos es más general pero gasta más memoria y es más largo (p. 89).
- Para el Fenwick, usa índices desde 1: simplifica la implementación (p. 86).
- En el árbol de segmentos del libro, el tamaño del arreglo se completa a una potencia de dos (p. 89).
- Al ordenar índices para comprimirlos, mantén el orden relativo para poder consultar rangos (p. 93).
- Si necesitas actualizar rangos y consultar rangos a la vez, el libro remite al cap. 28 (p. 94).
- Para el árbol de segmentos con mínimos, puedes hacer búsqueda binaria descendiendo por el árbol (p. 92).

## Trampas y errores típicos
- Recorrer el rango en cada consulta cuesta O(nq); con n y q grandes no pasa (p. 83).
- En la suma prefija, define el caso del rango que empieza en 0 para evitar errores de índice (p. 84).
- Recuerda que el Fenwick no sirve tal cual para mínimos y máximos (p. 89).
