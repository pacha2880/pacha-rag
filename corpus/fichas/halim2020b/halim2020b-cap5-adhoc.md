---
clave: halim2020b-cap5-adhoc
libro: Halim, Halim & Effendy (2020). Competitive Programming 4, Libro 2
capitulo: 5 Mathematics (5.1 Overview y 5.2 Ad Hoc Mathematical Problems)
paginas: 273-281
tipo: libro-ficha
nivel: inicial
temas: [Matemáticas, Ad Hoc, Aritmética, Estrategia]
ver_tambien: [halim2020b-cap5-teoria-numeros, halim2020b-cap5-combinatoria-probabilidad]
referencia: Halim, S., Halim, F. y Effendy, S. (2020). Competitive Programming 4: The Lower Bound of Programming Contests in the 2020s, Book 2. Edición de los autores (Lulu). https://cpbook.net
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Steven Halim, Felix Halim y Suhendry Effendy; no se reproduce su texto.
---

# Matemática ad hoc: guía de coach

## Para quién y cuándo
Para quien está en su primer año y ya resuelve problemas de implementación del Libro 1. Es el calentamiento del capítulo de matemática: problemas ligeros que piden solo programación básica y algo de álgebra. Léelo antes de entrar a teoría de números.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Motivación: por qué hay uno o dos problemas matemáticos por set ICPC, tabla de términos | inicial | ninguno | 5.1, p. 273 |
| Hallar fórmula o patrón simple | inicial | aritmética, tipos de 64 bits | 5.2, pp. 274-275 |
| Conversión de bases y variantes | inicial | división entera | 5.2, pp. 274-276 |
| Sucesiones y sistemas numéricos (Fibonacci, Catalan, progresiones) | inicial | listas de términos | 5.2, p. 276 |
| Logaritmos, exponentes y potencias | inicial | funciones de la biblioteca estándar | 5.2, p. 276 |
| Polinomios, fracciones y números grandes | inicial | BigInteger o equivalente | 5.2, pp. 277 |
| Ejercicios por subcategoría | inicial | los anteriores | 5.2, pp. 278-281 |

## Señales de reconocimiento
- Si el enunciado pide contar o sumar hasta un valor enorme (del orden de 10^18) y un bucle daría TLE → busca una fórmula cerrada de O(1) (p. 274).
- Si aparecen bases numéricas poco comunes, o una base arbitraria → conviértelas pasando por base 10, o usa la clase de enteros grandes del lenguaje (p. 274).
- Si el problema define una sucesión conocida o inventada → sigue la definición al pie de la letra, y simplifica la fórmula solo si el límite lo exige (p. 276).
- Si hay logaritmos, potencias o cambio de base → mira qué funciones ofrece tu lenguaje para la base pedida (p. 276).
- Si el resultado desborda 64 bits y no se pide módulo → entera grande de la biblioteca, o fracciones exactas cuando hay divisiones (pp. 277-278).
- Un problema que no encaja en ninguna subcategoría suele ser "realmente ad hoc": léelo con calma antes de buscar técnica (adaptación).

## Consejos del autor
- Si eres nuevo en matemática competitiva, resuelve al menos 2 o 3 problemas de cada subcategoría, empezando por los marcados con asterisco (p. 277).
- Muchos de estos problemas son de los más fáciles del set, pero para rendir bien en concursos hay que dominar también el resto del capítulo (p. 274).
- Probar con n pequeños para descubrir el patrón antes de programar la fórmula es lo que sugieren varios ejercicios (p. 278).
- El autor admite que los términos matemáticos cambian según el país y el idioma; si un nombre no te suena, búscalo en la tabla 5.1 y estudia lo que designa (p. 273).
- Consejo de entrenamiento del autor: en un equipo ICPC conviene que alguien se especialice en matemática (p. 324).

## Trampas y errores típicos
- Los "casi O(1)" de este bloque desbordan con facilidad: los ejercicios insisten en `long long` cuando se suman progresiones (p. 278).
- Los casos especiales de fórmulas, como la razón igual a 1 en una progresión geométrica, rompen soluciones directas (p. 278).

## Problemas recomendados
- Kattis twostones (fórmula: solo paridad)
- UVa 10161 - Ant on a Chessboard (raíz cuadrada y techo)
- Kattis basicremains (bases y enteros grandes; equivale a UVa 10551)
- UVa 00343 - What Base Is This?
- UVa 00575 - Skew Binary
- UVa 00264 - Count on Cantor (patrón en una cuadrícula)
- Kattis mixedfractions
- UVa 10814 - Simplifying Fractions
