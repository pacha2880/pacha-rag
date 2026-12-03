---
clave: laaksonen2020-cap3
libro: Laaksonen (2020). Competitive Programmer's Handbook
capitulo: 3 Sorting
paginas: 25-34
tipo: libro-ficha
nivel: inicial
temas: [Ordenamiento, Búsqueda Binaria, C++, Complejidad]
ver_tambien: [laaksonen2020-cap4, laaksonen2020-cap8, laaksonen2020-cap9]
referencia: Laaksonen, A. Competitive Programmer's Handbook (versión consultada: borrador del 3 de julio de 2018). https://cses.fi/book/book.pdf
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Antti Laaksonen; no se reproduce su texto.
---

# Ordenamiento y búsqueda binaria: guía de coach

## Para quién y cuándo
Para quien ya sabe estimar complejidad (cap. 2). Ordenar y buscar con búsqueda binaria resuelve muchos problemas fáciles y medianos. Léelo en la segunda o tercera semana, y repasa la parte de búsqueda binaria sobre la respuesta.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Teoría: inversiones, cota n log n, ordenamiento por conteo | inicial | cap. 2 | 3.1, pp. 25-29 |
| Usar sort de C++, pares, tuplas, structs y comparadores | inicial | C++ básico | 3.2, pp. 29-31 |
| Búsqueda binaria en un arreglo ordenado y funciones de la librería | inicial | 3.2 | 3.3, pp. 31-33 |
| Búsqueda binaria sobre la respuesta y sobre funciones unimodales | avanzado | 3.3 | 3.3, pp. 33-34 |

## Señales de reconocimiento
- Si preguntan si hay dos elementos iguales, o cuál es el más frecuente → ordena y mira vecinos (p. 25).
- Si el arreglo está ordenado y hay que buscar un valor → búsqueda binaria (p. 31).
- Si piden la menor solución válida y sabes que ser válida es una propiedad creciente → búsqueda binaria sobre la respuesta (p. 33).
- Si hay que hallar el máximo de una función que primero crece y luego decrece → búsqueda binaria sobre la pendiente (p. 34).
- Si los valores son enteros pequeños (hasta un c del orden de n) → ordenamiento por conteo, lineal (p. 28).

## Consejos del autor
- Casi nunca conviene escribir tu propio ordenamiento en un concurso: la librería ahorra tiempo y es correcta y eficiente (p. 29).
- Los algoritmos de ordenamiento sirven como ejemplo de técnicas de diseño, por eso el capítulo los repasa (p. 25).
- Entender por qué los ordenamientos que solo intercambian vecinos son cuadráticos y por qué los comparativos no bajan de n log n te ayuda a no buscar milagros (pp. 26-28).
- Para ordenar estructuras propias, define el operador de comparación dentro de la estructura o pasa una función externa (pp. 30-31).
- Las funciones de límite inferior y superior de la librería evitan escribir la búsqueda a mano (p. 32).

## Trampas y errores típicos
- Para el máximo de una función unimodal, el autor avisa que no se admiten valores consecutivos iguales, porque entonces no se sabe hacia dónde seguir (p. 34).
- La búsqueda binaria sobre la respuesta necesita un valor inicial seguro (uno que sabes que es válido) (p. 33).
- Cuando cada comprobación cuesta O(n), el total es n log z, no log z (p. 33). Cuéntalo al estimar **(adaptación)**.
- La búsqueda binaria solo vale si el arreglo está ordenado; de lo contrario el orden no guía nada (p. 31).
