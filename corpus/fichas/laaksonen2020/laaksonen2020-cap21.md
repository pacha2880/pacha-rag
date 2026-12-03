---
clave: laaksonen2020-cap21
libro: Laaksonen (2020). Competitive Programmer's Handbook
capitulo: 21 Number theory
paginas: 197-206
tipo: libro-ficha
nivel: mixto
temas: [Teoría de Números, Aritmética Modular, Matemáticas, Primos]
ver_tambien: [laaksonen2020-cap1, laaksonen2020-cap22, laaksonen2020-cap23, laaksonen2020-cap26]
referencia: Laaksonen, A. Competitive Programmer's Handbook (versión consultada: borrador del 3 de julio de 2018). https://cses.fi/book/book.pdf
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Antti Laaksonen; no se reproduce su texto.
---

# Teoría de números: guía de coach

## Para quién y cuándo
Para quien ya sabe el módulo básico del cap. 1 y quiere resolver problemas de conteo o de números grandes. Primos, mcd y potencia modular son de primer año; el inverso modular, ecuaciones diofánticas y el teorema chino del resto son de nivel avanzado. El prefacio avisa que el ICPC pide más matemática que el IOI.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Factores, factorización, cantidad y suma de divisores; primos, densidad, conjeturas | inicial | divisibilidad | 21.1, pp. 197-199 |
| Prueba de primalidad y factorización en O(raíz de n); criba de Eratóstenes | inicial | 21.1 | 21.1, pp. 199-200 |
| Algoritmo de Euclides, función phi de Euler | inicial | 21.1 | 21.1, pp. 200-201 |
| Aritmética modular: potencia, teoremas de Fermat y Euler, inverso modular | avanzado | cap. 1 | 21.2, pp. 201-204 |
| Ecuaciones diofánticas y teorema chino del resto | avanzado | Euclides | 21.3, pp. 204-205 |
| Otros resultados: Lagrange, Zeckendorf, ternas pitagóricas, Wilson | experto | 21.1 | 21.4, pp. 205-206 |

## Señales de reconocimiento
- Si n llega a unos 10^12 y piden saber si es primo → prueba hasta la raíz, O(raíz de n) (p. 199).
- Si hay que listar o consultar muchos primos hasta un límite → criba de Eratóstenes, casi lineal (p. 200).
- Si piden mcd, mínimo común múltiplo o simplificar fracciones → Euclides (p. 200).
- Si piden x elevado a n módulo m con n enorme → potenciación modular en O(log n) (p. 202).
- Si hay que dividir bajo módulo → inverso modular, que existe solo si x y m son coprimos (p. 203).
- Si piden resolver ax + by = c en enteros → solución con Euclides extendido, existe cuando c es múltiplo del mcd (p. 204).
- Si hay un sistema de congruencias con módulos coprimos entre sí → teorema chino del resto (p. 205).

## Consejos del autor
- En esta parte el autor remarca que muchas preguntas sobre enteros son muy difíciles aunque parezcan simples (p. 197).
- Para primalidad y factorización basta probar divisores hasta la raíz, porque si n es compuesto tiene un factor menor o igual a ella (p. 199).
- Euclides es quizá el primer algoritmo conocido de la historia, y es logarítmico (p. 200).
- En la potencia modular, calcula x elevado a n/2 una sola vez para que sea logarítmica (p. 202).
- Con módulo primo, el inverso se obtiene con una sola potenciación (p. 203).
- El teorema de Wilson sirve de prueba de primalidad, pero en la práctica no se usa por el costo del factorial (p. 206).

## Trampas y errores típicos
- Los enteros sin signo se representan módulo 2^k y dan vuelta al desbordar (p. 204).
- Un inverso modular puede no existir: por ejemplo, 2 módulo 4 (p. 203).
- No olvides que el libro supone enteros en todo el capítulo (p. 197).
