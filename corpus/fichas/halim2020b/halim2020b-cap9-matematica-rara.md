---
clave: halim2020b-cap9-matematica-rara
libro: Halim, Halim & Effendy (2020). Competitive Programming 4, Libro 2
capitulo: 9 Rare Topics (9.12 Pollard's rho, 9.13 Chinese Remainder Theorem, 9.14 Lucas' Theorem, 9.15 Rare Formulas, 9.16 Combinatorial Game Theory, 9.17 Gaussian Elimination)
paginas: 528-545
tipo: libro-ficha
nivel: experto
temas: [Matemáticas, Teoría de Números, Teoría de Juegos, Álgebra Lineal, Combinatoria]
ver_tambien: [halim2020b-cap5-teoria-numeros, halim2020b-cap5-combinatoria-probabilidad, halim2020b-cap5-ciclos-juegos-matrices, halim2020b-cap9-fft-debruijn]
referencia: Halim, S., Halim, F. y Effendy, S. (2020). Competitive Programming 4: The Lower Bound of Programming Contests in the 2020s, Book 2. Edición de los autores (Lulu). https://cpbook.net
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Steven Halim, Felix Halim y Suhendry Effendy; no se reproduce su texto.
---

# Matemática rara: guía de coach

## Para quién y cuándo
Para el integrante del equipo que ya se especializó en matemática (capítulo 5) y quiere los extras que a veces deciden un problema. Léelo solo después de dominar aritmética modular, Euclides extendido, binomiales y el juego básico de minimax.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Rho de Pollard (factorizar enteros grandes) | experto | factorización por prueba, módulo | 9.12, pp. 528-529 |
| Teorema chino del resto | experto | Euclides extendido, inverso modular | 9.13, pp. 530-533 |
| Teorema de Lucas (C(n, k) módulo primo) | experto | binomiales, módulo primo | 9.14, pp. 534-535 |
| Fórmulas y teoremas raros | experto | combinatoria | 9.15, pp. 536-537 |
| Teoría combinatoria de juegos (Nim, Sprague-Grundy) | experto | juegos básicos con minimax | 9.16, pp. 538-542 |
| Eliminación gaussiana | experto | álgebra lineal básica | 9.17, pp. 543-545 |

## Señales de reconocimiento
- Si hay que factorizar números muy grandes (bastante más que lo que aguanta la división de prueba) → Pollard rho (p. 528).
- Si dan un sistema de congruencias con módulos distintos → teorema chino del resto; hay una versión general para módulos no coprimos (p. 530).
- Si piden C(n, k) módulo un primo pequeño con n enorme → teorema de Lucas (p. 534).
- Si piden un conteo y la fórmula se ve difícil de derivar, como círculo de Moser, árboles con ciertas propiedades o árboles generadores de un grafo bipartito completo → revisa la lista de fórmulas raras (p. 536).
- Si el juego es de montones y movimientos independientes → Nim y suma de Grundy; el libro cubre Nim clásico y variantes (p. 538).
- Si hay un sistema de ecuaciones lineales o el determinante de una matriz → eliminación gaussiana (p. 543).

## Consejos del autor
- El autor aclara que Pollard rho se usa muy rara vez: la división de prueba optimizada basta para casi todos los problemas de teoría de números (p. 529).
- En muchos problemas con teorema chino también sirve fuerza bruta (por ejemplo en UVa 00756) (p. 533).
- Para Lucas existe también la alternativa de precomputar una tabla de binomiales pequeños (p. 535).
- Los casos de dos ecuaciones y dos incógnitas no necesitan eliminación gaussiana; cuidado con casos borde (p. 545).
- Los problemas de este bloque casi siempre se resuelven mejor con la técnica estándar de capítulos previos si el límite lo permite (adaptación).
- Para las fórmulas raras, el autor da pocas y avisa que solo "extremadamente raras" aparecen (p. 482).

## Trampas y errores típicos
- Para Lucas, los valores ni y ki deben ser menores que el primo p (p. 535).
- En teoría de juegos, distingue Nim normal del Nim misère; hay problemas de ambos (p. 542).
- El determinante entero exige una variante de la eliminación gaussiana (p. 545).

## Problemas recomendados
- UVa 11476 - Factoring Large Numbers (Pollard rho)
- UVa 00756 - Biorhythms (CRT)
- Kattis chineseremainder
- LA 6916 - Punching Robot (Lucas)
- UVa 13108 - Juanma and the Drinking Game (fórmula rara)
- UVa 10165 - Stone Game (Nim clásico)
- UVa 11311 - Exclusively Edible
- UVa 11319 - Stupid Sequence?
