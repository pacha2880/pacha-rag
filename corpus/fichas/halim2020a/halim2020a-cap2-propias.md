---
clave: halim2020a-cap2-propias
libro: Halim, Halim & Effendy (2020). Competitive Programming 4, Libro 1
capitulo: 2 Data Structures and Libraries (2.4, estructuras con librería propia)
paginas: 94-127
tipo: libro-ficha
nivel: mixto
temas: [Estructuras de Datos, Grafos, Union-Find, Consultas de Rango, Árboles de Segmentos]
ver_tambien: [halim2020a-cap4-recorridos, halim2020a-cap4-mst, halim2020a-cap3-dp, "Libro 2, árbol de segmentos avanzado y descomposición"]
referencia: Halim, S., Halim, F. y Effendy, S. (2020). Competitive Programming 4: The Lower Bound of Programming Contests in the 2020s, Book 1. Edición de los autores (Lulu). https://cpbook.net
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Steven Halim, Felix Halim y Suhendry Effendy; no se reproduce su texto.
---

# Estructuras que hay que tener preparadas: guía de coach

## Para quién y cuándo
Para quien ya domina las estructuras de librería y se prepara para grafos y consultas sobre arreglos. Estas estructuras no vienen en la librería estándar, así que el autor insiste en llegar a los contests con una implementación sin errores ya probada.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Cómo guardar un grafo: matriz, lista de adyacencia, lista de aristas, grafo implícito | inicial | arreglos, vectores | 2.4.1, pp. 94-98 |
| Union-Find (conjuntos disjuntos) | inicial | árboles, arreglos | 2.4.2, pp. 99-103 |
| Árbol de Fenwick (sumas acumuladas con actualizaciones) | avanzado | máscaras de bits, sumas de prefijo | 2.4.3, pp. 104-113 |
| Árbol de segmentos (mínimo o suma en rangos; actualización diferida) | avanzado | recursión, árbol binario en arreglo | 2.4.4, pp. 114-123 |
| Comparación Fenwick contra árbol de segmentos | avanzado | los dos anteriores | tabla 2.6, p. 122 |

## Señales de reconocimiento
- Si ves un grafo en la entrada → lista de adyacencia como primera opción; la matriz solo si es pequeño y denso, y deja de ser viable con V mayor a unos 5000 (p. 95).
- Si el enunciado describe una cuadrícula, un estado o un tablero como "vértices" → grafo implícito, sin construirlo explícitamente (p. 97).
- Si hay que unir grupos y preguntar si dos elementos están en el mismo grupo → Union-Find; el libro lo liga a componentes conexas y al árbol de expansión mínima (p. 99).
- Si hay consultas de suma por rango con actualizaciones puntuales → árbol de Fenwick, más corto de codificar (p. 104).
- Si hay consultas de mínimo/máximo por rango con actualizaciones, o actualizaciones de rango → árbol de segmentos; con actualización de rango, versión diferida (p. 114).
- Si el arreglo es estático y no se actualiza → no hace falta ninguna de las dos; una suma de prefijos basta (tabla 2.6, p. 122).

## Consejos del autor
- Lleva lista una implementación correcta de cada estructura; todas las del libro evitan punteros y usan arreglos o vectores (p. 127).
- Usa Union-Find en lugar de combinar conjuntos de la librería: unirlos con la librería es ineficiente (p. 99).
- El árbol de Fenwick y el árbol de segmentos no son intercambiables: Fenwick es mucho más corto, pero el árbol de segmentos cubre más tipos de consulta (tabla 2.6).
- En el árbol de segmentos, aprender bien la técnica diferida: la nota al pie la presenta como una técnica que reaparece varias veces en el libro (p. 117).

## Trampas y errores típicos
- Índice 0 en el árbol de Fenwick: el libro lo señala como esquina clásica donde caen quienes no tienen cuidado (p. 105).
- Usar matriz de adyacencia en grafos grandes y ralos: memoria cuadrática (p. 95).
- Árbol de segmentos con actualización de rango sin técnica diferida: se pierde el O(log n) y llega el TLE (p. 117).

## Problemas recomendados
- UVa 11991 - Easy Problem from Rujia Liu (lista de adyacencia)
- Kattis unionfind / UVa 00793 (Union-Find básico)
- UVa 01197 - The Suspects (componentes con Union-Find)
- Kattis almostunionfind / UVa 11987 (Union-Find con una operación nueva)
- UVa 12086 - Potentiometers (suma dinámica en rango)
- UVa 11402 - Ahoy, Pirates (árbol de segmentos con actualización diferida)
- UVa 11423 - Cache Simulator (Fenwick con uso ingenioso)
