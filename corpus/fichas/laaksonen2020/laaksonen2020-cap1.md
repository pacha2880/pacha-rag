---
clave: laaksonen2020-cap1
libro: Laaksonen (2020). Competitive Programmer's Handbook
capitulo: Preface + 1 Introduction
paginas: ix, 3-16
tipo: libro-ficha
nivel: inicial
temas: [Estrategia, Implementación, Matemáticas, Aritmética Modular, Mentalidad]
ver_tambien: [laaksonen2020-cap2, laaksonen2020-cap21, "Halim, Halim & Effendy (2020), Libro 1, cap. 1, pp. 1-51"]
referencia: Laaksonen, A. Competitive Programmer's Handbook (versión consultada: borrador del 3 de julio de 2018). https://cses.fi/book/book.pdf
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Antti Laaksonen; no se reproduce su texto.
---

# Prefacio e introducción: guía de coach

## Para quién y cuándo
Es lo primero que hay que leer del libro, incluso si ya programas. El prefacio dice que no se necesita experiencia previa en programación competitiva, solo saber programar. Conviene volver a la sección 1.3 (números) antes de cada práctica, porque ahí están los errores que más cuestan puntos.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Qué es la programación competitiva: diseño más implementación | inicial | ninguno | cap. 1, p. 3 |
| Lenguajes y plantilla de C++ con la orden de compilación | inicial | saber programar | 1.1, pp. 3-4 |
| Entrada y salida rápida, archivos | inicial | C++ básico | 1.2, pp. 4-6 |
| Enteros de 32 y 64 bits, módulo, decimales | inicial | ninguno | 1.3, pp. 6-8 |
| Acortar código con typedef y macros | inicial | C++ | 1.4, pp. 8-10 |
| Matemática de apoyo: sumas, conjuntos, lógica, logaritmos | inicial | secundaria | 1.5, pp. 10-15 |
| IOI, ICPC, concursos en línea y libros recomendados | inicial | ninguno | 1.6, pp. 15-16 |

## Señales de reconocimiento
- Si el enunciado pide el resultado "módulo" un número grande como 10^9+7 → toma el residuo después de cada operación (p. 7).
- Si la respuesta es un número enorme y el lenguaje no lo soporta → el libro sugiere Python por sus enteros grandes (p. 3).
- Si el enunciado da la precisión de un decimal → imprime con ese número de decimales (p. 7).
- Si necesitas comparar dos decimales → usa una tolerancia pequeña, no igualdad (p. 8).
- Si una suma tiene una potencia de dos o una armónica → el capítulo da las cotas útiles (pp. 11-14).

## Consejos del autor
- Un buen estilo de concurso es directo y breve; los programas son cortos y no se mantienen después (p. 3).
- El autor opina que C++ es la mejor elección y casi siempre está disponible; en Google Code Jam 2017 lo usó el 79 % de los 3000 mejores (p. 3).
- Conviene dominar varios lenguajes y conocer sus ventajas (p. 3).
- Si la entrada es grande, desactiva la sincronización de las entradas estándar y usa salto de línea en vez de vaciar el búfer (p. 5).
- Si no sabes cuántos datos vendrán, lee hasta que se acabe la entrada (p. 5).
- Algunos jueces usan archivos en lugar de entrada estándar: se redirige al principio sin cambiar el resto (p. 6).
- Acortar nombres de tipos y usar macros acelera la escritura, pero los macros mal parentizados dan errores difíciles de ver (pp. 8-10).
- En ICPC solo hay un computador por equipo de tres, a diferencia de IOI, donde se compite de forma individual (p. 15). Para el equipo, eso implica repartir el tiempo de máquina **(adaptación)**.
- En ICPC se necesita más conocimiento y más matemática que en IOI, y la última hora del marcador está congelada (pp. 15-16).
- El autor insiste en que se aprende leyendo, resolviendo problemas y compitiendo (prefacio, p. ix).

## Trampas y errores típicos
- Multiplicar dos int y guardar en un long long sigue desbordando; hay que convertir antes de multiplicar (p. 6).
- Restas bajo módulo pueden dar residuo negativo; súmale el módulo si es necesario (p. 7).
- Un double representa enteros exactos solo hasta 2^53 (p. 8).
