---
clave: carvajal2016-cap6
libro: Carvajal Yucra et al. (2016). Introducción en C++ a la Programación Competitiva (Capítulo Estudiantil ACM-ICPC UMSA, Bolivia)
capitulo: 6 Algoritmos básicos (ordenamiento y búsqueda binaria)
paginas: 95-100
tipo: libro-ficha
nivel: inicial
temas: [Ordenamiento, Búsqueda binaria, Divide y vencerás]
ver_tambien: [carvajal2016-cap3, carvajal2016-cap7]
referencia: Carvajal Yucra, O. G., Castillo Gúzman, R. J., Charca Flores, D. A., Espinoza Argollo, B. F., Gonzales Velasquez, B. H., Mazuelos Rabaza, G. A., Rengel Sempértegui, A. P. y Troche Venegas, R. (2016). Introducción en C++ a la Programación Competitiva. Capítulo Estudiantil ACM-ICPC UMSA, La Paz, Bolivia. Licencia CC BY-NC-SA
derechos: Resumen y guía de lectura propios, con palabras propias y números de página para ir al original. La obra original es de sus autores y tiene licencia CC BY-NC-SA; este resumen se comparte con la misma licencia (CC BY-NC-SA 4.0).
---

# Ordenar y buscar: guía de coach

## Para quién y cuándo
Para el primer mes de entrenamiento. Ordenar y buscar sobre datos ordenados es la base de mucha técnica posterior. El capítulo es corto y se lee en una sentada.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Ordenamiento rápido (quicksort) | inicial | recursión | 6.1.1, pp. 95-96 |
| Ordenamiento por mezcla | inicial | recursión | 6.1.2, pp. 96-97 |
| Ordenamiento por montículos | inicial | árboles, cola de prioridad | 6.1.3, p. 97 |
| Ordenamiento por cuentas | inicial | arreglos | 6.1.4, p. 98 |
| Búsqueda binaria | inicial | arreglo ordenado | 6.2, pp. 98-100 |

## Señales de reconocimiento
- Si el enunciado exige comparar o agrupar elementos y n llega a 100 mil → ordena antes y luego recorre una sola vez. (adaptación)
- Si tus valores están en un rango pequeño y entero → ordenar por cuentas puede ser más simple (6.1.4).
- Si tienes datos ordenados y buscas uno o un límite → búsqueda binaria en vez de recorrer todo (6.2).
- Si buscas el primer valor que cumple una condición monótona → búsqueda binaria sobre la respuesta. (adaptación)

## Consejos del autor
- Con la búsqueda binaria, lo valioso no es el arreglo ordenado en sí, sino reconocer cuándo una respuesta se puede probar "sí o no" y esa respuesta es monótona; con eso resuelves problemas que no mencionan ningún arreglo. (adaptación)
- Practica ordenar por más de un criterio y con estructuras compuestas como los pares del capítulo 3; es muy frecuente en problemas reales. (adaptación)
- Antes de pasar al capítulo 7, resuelve algunos problemas del juez que solo requieran ordenar y recorrer; consolida el hábito de pensar en la complejidad. (adaptación)
- Los tres ordenamientos de comparación del capítulo (rápido, mezcla, montículos) son O(n log n); es el costo que debes recordar al estimar tiempo.
- El libro presenta cuatro ordenamientos con implementación. Como coach: conócelos para entender el costo, pero en concurso lo habitual es usar la función de ordenar de la biblioteca estándar. (adaptación)
- Estudia la versión de búsqueda binaria del libro para fijar los límites: los errores de uno de más o de menos son los clásicos. (adaptación)

## Trampas y errores típicos
- La búsqueda binaria solo funciona sobre datos ordenados; olvidar ordenar da respuestas erróneas sin ningún aviso. (adaptación)
- Límites mal inicializados producen bucles infinitos y TLE. (adaptación)
