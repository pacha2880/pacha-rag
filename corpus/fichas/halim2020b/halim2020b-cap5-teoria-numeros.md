---
clave: halim2020b-cap5-teoria-numeros
libro: Halim, Halim & Effendy (2020). Competitive Programming 4, Libro 2
capitulo: 5 Mathematics (5.3 Number Theory)
paginas: 282-297
tipo: libro-ficha
nivel: avanzado
temas: [Matemáticas, Teoría de Números, Aritmética Modular, Primos, Estrategia]
ver_tambien: [halim2020b-cap5-ciclos-juegos-matrices, halim2020b-cap9-matematica-rara, halim2020b-cap5-combinatoria-probabilidad]
referencia: Halim, S., Halim, F. y Effendy, S. (2020). Competitive Programming 4: The Lower Bound of Programming Contests in the 2020s, Book 2. Edición de los autores (Lulu). https://cpbook.net
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Steven Halim, Felix Halim y Suhendry Effendy; no se reproduce su texto.
---

# Teoría de números: guía de coach

## Para quién y cuándo
Para quien ya hizo los ad hoc matemáticos y busca resolver problemas con primos, divisores y módulos. El autor dice que en los ICPC de Asia salen con frecuencia y recomienda que un integrante del equipo se especialice en esto. Va después de las secciones de bucles y arreglos del Libro 1.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Test de primalidad y criba de Eratóstenes | inicial | bucles, arreglos | 5.3.1, pp. 282-283 |
| Primalidad probabilística (solo Java) | avanzado | primos | 5.3.2, p. 284 |
| Factorización por divisiones de prueba | inicial | criba | 5.3.3, pp. 284-285 |
| Funciones sobre factores primos (nº de divisores, suma, phi de Euler) | avanzado | factorización | 5.3.4, pp. 286-287 |
| Criba modificada | avanzado | criba, 5.3.4 | 5.3.5, p. 288 |
| MCD y MCM | inicial | división entera | 5.3.6, pp. 288-289 |
| Factorial y trabajo con factores primos | avanzado | factorización | 5.3.7-5.3.8, p. 289 |
| Aritmética modular e inverso multiplicativo | avanzado | potencia modular (5.8) | 5.3.9, pp. 290-291 |
| Euclides extendido y ecuación diofántica lineal | avanzado | MCD | 5.3.10, pp. 292-293 |

## Señales de reconocimiento
- Si hay que listar o contar primos en un rango no mayor a unos 10^7 → criba; ese es el límite práctico que da el autor (p. 283).
- Si se prueba la primalidad de pocos números muy grandes, más allá de 64 bits → en Java existe una función probabilística que ahorra código (p. 284).
- Si se consultan funciones aritméticas (cantidad de divisores, phi) sobre muchos valores de un rango grande → criba modificada, no una llamada por número (p. 288).
- Si piden algo de n! con n grande, como divisibilidad → trabaja con los exponentes de los factores primos, no con el factorial (p. 289).
- Si el número es gigante pero solo se pide su residuo o divisibilidad → módulo dígito a dígito (p. 290).
- Si hay una división y se pide el resultado módulo m → inverso multiplicativo, nunca dividir los residuos (p. 291).
- Si aparece "a·x + b·y = c" con enteros → Euclides extendido y ecuación diofántica (p. 292).

## Consejos del autor
- Domina cuantos temas de teoría de números puedas: sin la teoría, o el ataque directo da TLE o la entrada no se puede manejar (p. 282).
- El test de primalidad "bueno para el concurso" ya es el de dividir solo por primos hasta la raíz; la criba conviene si hay muchos números (p. 282).
- El MCD rara vez es el problema principal; suele ser una pieza de una solución mayor (p. 288).
- Con certeza 10 en la prueba probabilística basta; subirla aumenta el riesgo de TLE (p. 284).
- En 2020 el autor nota que hay menos problemas de enteros grandes y más de aritmética modular (p. 290).

## Trampas y errores típicos
- El módulo de un negativo difiere entre Python y C++/Java; para obtener un residuo no negativo, el libro usa suma de m y otro módulo (p. 290).
- Dividir residuos por separado da resultados erróneos; hay que usar el inverso modular (p. 291).
- El inverso modular solo existe si MCD(b, m) = 1 (p. 293).
- Para el MCM calcula antes la división y luego multiplica, para no desbordar (p. 289).

## Problemas recomendados
- UVa 00543 - Goldbach's Conjecture (criba)
- UVa 00583 - Prime Factors
- UVa 00294 - Divisors
- UVa 10699 - Count the Factors
- UVa 10139 / Kattis factovisors (n! y factores primos)
- UVa 10176 - Ocean Deep; Make it Shallow (módulo)
- UVa 10104 - Euclid Problem
- Kattis modulararithmetic (inverso modular)
