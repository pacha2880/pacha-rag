---
clave: laaksonen2020-cap4
libro: Laaksonen (2020). Competitive Programmer's Handbook
capitulo: 4 Data structures
paginas: 35-45
tipo: libro-ficha
nivel: inicial
temas: [Estructuras de Datos, C++, STL]
ver_tambien: [laaksonen2020-cap3, laaksonen2020-cap9, laaksonen2020-cap13, laaksonen2020-cap10]
referencia: Laaksonen, A. Competitive Programmer's Handbook (versión consultada: borrador del 3 de julio de 2018). https://cses.fi/book/book.pdf
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Antti Laaksonen; no se reproduce su texto.
---

# Estructuras de datos de C++: guía de coach

## Para quién y cuándo
Para quien ya programa en C++ y quiere dejar de escribir estructuras a mano. Es referencia: lee una vez completo y vuelve cuando no sepas cuál contenedor usar. Va después de ordenar y buscar (cap. 3).

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Arreglos dinámicos y cadenas | inicial | C++ | 4.1, pp. 35-36 |
| Conjuntos, multiconjuntos y mapas, ordenados y con hash | inicial | 4.1 | 4.2-4.3, pp. 37-39 |
| Iteradores y rangos | inicial | 4.2 | 4.4, pp. 39-41 |
| Bitset, deque, pila, cola, cola de prioridad | inicial | 4.2 | 4.5, pp. 41-43 |
| Estructuras de g++ con acceso por posición (conjunto indexado) | avanzado | 4.4 | 4.5, p. 43 |
| Datos contra ordenamiento: cuál conviene | inicial | 4.2, cap. 3 | 4.6, pp. 44-45 |

## Señales de reconocimiento
- Si necesitas insertar, borrar y preguntar si existe un elemento → conjunto (p. 37).
- Si necesitas asociar claves arbitrarias con valores → mapa (p. 38).
- Si necesitas el vecino más cercano de un valor en un conjunto ordenado → límite inferior o superior con iteradores (p. 40).
- Si necesitas sacar siempre el mínimo o el máximo → cola de prioridad, que tiene constantes menores que un conjunto (p. 42).
- Si necesitas el k-ésimo elemento o la posición de un elemento en un conjunto dinámico → el conjunto indexado de g++ (p. 43).
- Si cada elemento es un bit y n es grande → bitset, usa 32 veces menos memoria que enteros (p. 41).

## Consejos del autor
- Usa la librería estándar siempre que se pueda: ahorra mucho tiempo (p. 35).
- Pregúntate qué operaciones son eficientes en la estructura elegida; esa es la cuestión central (p. 35).
- Elegir entre conjunto ordenado y con hash es muchas veces cuestión de gusto; el ordenado mantiene el orden y ofrece más funciones, el de hash puede ser más rápido (p. 37).
- Un deque es más lento que un vector aunque sus extremos sean O(1) (p. 42).
- Con la misma complejidad, el resultado puede variar mucho: en el ejemplo de la p. 45, la versión con hash fue 4-5 veces más rápida que con conjunto ordenado, y ordenar ambas listas fue unas 10 veces más rápido que el conjunto ordenado, aunque ambos eran n log n.
- Cuando se puede resolver con datos o con ordenamiento, prueba ambos (p. 44).

## Trampas y errores típicos
- Consultar una clave que no existe en un mapa la crea con valor por defecto (p. 38).
- En un multiconjunto, borrar un valor quita todas sus copias; para quitar una hay que hacerlo por iterador (p. 38).
- El iterador de fin apunta fuera de la estructura; el rango es semiabierto (p. 39).
- La cola de prioridad saca primero el mayor; para el menor hay que cambiarlo explícitamente (p. 42).
- El conjunto con hash no ofrece funciones basadas en orden (p. 40).
