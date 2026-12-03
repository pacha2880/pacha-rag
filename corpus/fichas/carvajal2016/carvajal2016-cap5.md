---
clave: carvajal2016-cap5
libro: Carvajal Yucra et al. (2016). Introducción en C++ a la Programación Competitiva (Capítulo Estudiantil ACM-ICPC UMSA, Bolivia)
capitulo: 5 Matemáticas
paginas: 83-94
tipo: libro-ficha
nivel: inicial
temas: [Matemáticas, Teoría de números, Primos, Aritmética modular]
ver_tambien: [carvajal2016-cap4, carvajal2016-cap9]
referencia: Carvajal Yucra, O. G., Castillo Gúzman, R. J., Charca Flores, D. A., Espinoza Argollo, B. F., Gonzales Velasquez, B. H., Mazuelos Rabaza, G. A., Rengel Sempértegui, A. P. y Troche Venegas, R. (2016). Introducción en C++ a la Programación Competitiva. Capítulo Estudiantil ACM-ICPC UMSA, La Paz, Bolivia. Licencia CC BY-NC-SA
derechos: Resumen y guía de lectura propios, con palabras propias y números de página para ir al original. La obra original es de sus autores y tiene licencia CC BY-NC-SA; este resumen se comparte con la misma licencia (CC BY-NC-SA 4.0).
---

# Matemáticas para concursos: guía de coach

## Para quién y cuándo
Para el primer año de entrenamiento. Primos, criba, MCD y exponenciación modular aparecen una y otra vez en los problemas fáciles y medios de cualquier juez, así que conviene tenerlos como herramientas de memoria.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Series aritméticas, geométricas y especiales | inicial | álgebra de colegio | 5.2, pp. 83-85 |
| Números primos y prueba de primalidad | inicial | bucles | 5.3, p. 85 |
| Criba de Eratóstenes | inicial | primos | 5.4, pp. 86-87 |
| Factorización de enteros | inicial | criba | 5.5, pp. 87-89 |
| MCD y mcm | inicial | divisibilidad | 5.6, pp. 89-91 |
| Exponenciación binaria módulo m | inicial | operaciones de bits (cap. 4) | 5.7, pp. 91-94 |

## Señales de reconocimiento
- Si te piden la suma de una progresión de números → busca una fórmula cerrada en 5.2 en vez de sumar uno por uno. (adaptación)
- Si el problema pide saber si muchos números son primos → criba precalculada en lugar de probar uno por uno (5.4).
- Si hay muchas consultas de factorización → el libro propone una modificación de la criba que deja cada consulta en tiempo logarítmico (5.5).
- Si piden mínimo común múltiplo o simplificar fracciones → MCD y mcm; el libro advierte que el método lento no sirve con muchas consultas y propone el de Euclides (5.6).
- Si piden a^b mod m con b enorme → exponenciación binaria, logarítmica en b, en lugar de multiplicar b veces (5.7).

## Consejos del autor
- Estos temas son herramientas de repertorio: conviene tener tu propia versión probada de la criba y del MCD guardada en tu plantilla de concurso. (adaptación)
- Entre las series, memoriza las especiales de la p. 84; ahorran tiempo en problemas de conteo. (adaptación)
- La criba se escribe una vez y se precalcula al inicio del programa; luego cada consulta es instantánea (p. 86).
- Para la primalidad de un número aislado basta una prueba optimizada que se detiene mucho antes de n (p. 85).
- Cuando haya muchas consultas, piensa primero en precalcular. (adaptación)

## Trampas y errores típicos
- Potencias y productos crecen rápido: usa long long y aplica el módulo en cada paso. (adaptación)
- Un arreglo de 10 millones de enteros, como el del ejemplo de factorización (p. 88), consume memoria considerable; revisa el límite del problema. (adaptación)
