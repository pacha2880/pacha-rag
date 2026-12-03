---
clave: laaksonen2020-cap8
libro: Laaksonen (2020). Competitive Programmer's Handbook
capitulo: 8 Amortized analysis
paginas: 77-82
tipo: libro-ficha
nivel: mixto
temas: [Dos Punteros, Estructuras de Datos, Complejidad, Pila Monótona]
ver_tambien: [laaksonen2020-cap9, laaksonen2020-cap3, laaksonen2020-cap2]
referencia: Laaksonen, A. Competitive Programmer's Handbook (versión consultada: borrador del 3 de julio de 2018). https://cses.fi/book/book.pdf
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Antti Laaksonen; no se reproduce su texto.
---

# Análisis amortizado y dos punteros: guía de coach

## Para quién y cuándo
Para quien ya entiende complejidad y ordenamiento. Es un capítulo corto con tres patrones que aparecen mucho en problemas medianos. El primero (dos punteros) es de nivel inicial; los otros dos, con pila y cola, son avanzados porque cuesta verlos solos.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Idea del análisis amortizado | inicial | cap. 2 | p. 77 |
| Dos punteros: subarreglo con suma dada, y suma de dos | inicial | ordenar, cap. 3 | 8.1, pp. 77-79 |
| Elemento menor más cercano con pila | avanzado | pila, 8.1 | 8.2, pp. 79-81 |
| Mínimo de ventana deslizante con cola | avanzado | 8.2 | 8.3, pp. 81-82 |

## Señales de reconocimiento
- Si hay un arreglo de enteros positivos y pregunta por un subarreglo contiguo con cierta suma → dos punteros (p. 77).
- Si hay que encontrar dos valores cuya suma sea un objetivo → ordena y usa dos punteros, o búsqueda binaria; ambos son n log n (p. 79).
- Si piden tres valores con suma dada → el libro señala una solución cuadrática con la idea de los dos punteros (p. 79).
- Si para cada elemento necesitas el anterior más pequeño → pila (p. 79).
- Si necesitas el mínimo en cada ventana de tamaño fijo → cola donde los valores crecen (p. 81).
- Si un bucle parece cuadrático pero cada elemento entra y sale de una estructura una sola vez → el análisis amortizado lo deja lineal (p. 80).

## Consejos del autor
- Cuando la estructura del código no revela bien la eficiencia, estima el total de operaciones sobre toda la ejecución en lugar de cada paso aislado (p. 77).
- En dos punteros, que ambos solo avancen hacia un lado es lo que garantiza que sea eficiente (p. 77).
- No hay cota útil para lo que avanza un puntero en un solo turno, pero sí para el total (p. 78).
- Una forma de razonar en pila y cola: cada elemento entra una vez y sale a lo sumo una vez (pp. 80-82).
- El autor deja como ejercicio pensar cómo resolver 3SUM en O(n^2) usando la idea del capítulo (p. 79).
- Que 3SUM no se pudiera mejorar durante mucho tiempo y luego sí, según el libro, es un recordatorio de no dar por cerrada una cota (p. 79, nota).

## Trampas y errores típicos
- El método de dos punteros para subarreglos con suma dada supone enteros positivos; con valores negativos, mover el puntero derecho ya no garantiza nada (p. 77) **(adaptación)**.
- Para la suma de dos, el arreglo debe estar ordenado antes de usar los punteros; el orden agrega n log n (p. 79).
- En la ventana deslizante, hay que quitar el elemento del frente cuando sale de la ventana (p. 81).
