---
clave: carvajal2016-cap3
libro: Carvajal Yucra et al. (2016). Introducción en C++ a la Programación Competitiva (Capítulo Estudiantil ACM-ICPC UMSA, Bolivia)
capitulo: 3 Estructura de datos 1
paginas: 53-74
tipo: libro-ficha
nivel: inicial
temas: [Estructuras de datos, STL, C++]
ver_tambien: [carvajal2016-cap6, carvajal2016-cap7, carvajal2016-cap8]
referencia: Carvajal Yucra, O. G., Castillo Gúzman, R. J., Charca Flores, D. A., Espinoza Argollo, B. F., Gonzales Velasquez, B. H., Mazuelos Rabaza, G. A., Rengel Sempértegui, A. P. y Troche Venegas, R. (2016). Introducción en C++ a la Programación Competitiva. Capítulo Estudiantil ACM-ICPC UMSA, La Paz, Bolivia. Licencia CC BY-NC-SA
derechos: Resumen y guía de lectura propios, con palabras propias y números de página para ir al original. La obra original es de sus autores y tiene licencia CC BY-NC-SA; este resumen se comparte con la misma licencia (CC BY-NC-SA 4.0).
---

# Estructuras de datos básicas con la STL: guía de coach

## Para quién y cuándo
Para el primer o segundo mes de entrenamiento, cuando ya manejas entrada/salida y bucles. Es el capítulo que más seguido vas a consultar después como referencia, porque casi todo problema usa al menos un vector, un conjunto o un mapa.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Qué es una estructura de datos y genericidad | inicial | cap. 1 | 3.1, p. 53 |
| Arreglos, matrices y pares | inicial | tipos de datos | 3.2, pp. 53-56 |
| Vector | inicial | arreglos | 3.3.1.1, pp. 57-60 |
| Pila | inicial | vector | 3.3.1.2, p. 60 |
| Cola | inicial | pila | 3.3.1.3, pp. 61-62 |
| Cola de prioridad | inicial | cola | 3.3.2.1, pp. 63-64 |
| Conjunto | inicial | ninguno especial | 3.3.2.2, pp. 65-68 |
| Mapa | inicial | conjunto | 3.3.2.3, pp. 69-74 |

## Señales de reconocimiento
- Si necesitas una lista cuyo tamaño no conoces de antemano → vector en lugar de arreglo fijo. (adaptación)
- Si necesitas procesar elementos en orden inverso al de llegada → pila; si en orden de llegada → cola. (adaptación)
- Si en cada paso debes sacar el mayor o el menor de lo que tienes → cola de prioridad; por defecto saca el mayor y el libro muestra cómo invertirlo (p. 63). Es además la base de varios algoritmos de grafos (adaptación).
- Si preguntas muchas veces "¿ya vi este valor?" → conjunto; sus operaciones principales son logarítmicas (pp. 65-68).
- Si debes asociar una clave con un valor (conteos, nombres, ids) → mapa (pp. 69-74).
- Si necesitas el primer elemento no menor que un valor dado → lower_bound del conjunto o del mapa.

## Consejos del autor
- El capítulo funciona sobre todo como referencia: cada estructura trae la lista de sus funciones y su costo, así que úsalo como cheat sheet para saber qué operación cuesta qué.
- Acceder a una posición de un vector es constante, mientras que eliminar no lo es; el código de ejemplo lo señala en comentarios (pp. 59-60).
- Practica cada estructura con problemas fáciles de un juez antes de pasar a las siguientes. (adaptación)

## Trampas y errores típicos
- Una cola de prioridad pensada como "menor primero" necesita declararse con el comparador greater; si no, devuelve lo contrario de lo esperado (p. 63).
- Los conjuntos no guardan repetidos: si necesitas contar duplicados, un mapa de conteos es lo adecuado. (adaptación)
