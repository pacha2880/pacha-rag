---
clave: laaksonen2020-cap25
libro: Laaksonen (2020). Competitive Programmer's Handbook
capitulo: 25 Game theory
paginas: 235-242
tipo: libro-ficha
nivel: avanzado
temas: [Teoría de Juegos, Nim, Sprague-Grundy, Matemáticas]
ver_tambien: [laaksonen2020-cap10, laaksonen2020-cap7, laaksonen2020-cap5]
referencia: Laaksonen, A. Competitive Programmer's Handbook (versión consultada: borrador del 3 de julio de 2018). https://cses.fi/book/book.pdf
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Antti Laaksonen; no se reproduce su texto.
---

# Teoría de juegos: guía de coach

## Para quién y cuándo
Para quien ya hace DP y entiende operaciones de bits (xor, cap. 10). Trata juegos de dos jugadores sin azar, donde hay que decidir quién gana con juego perfecto. Aparece pocas veces por contest, pero cuando aparece es muy reconocible; el nim es nivel avanzado y Sprague-Grundy sube un peldaño.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Estados ganadores y perdedores | inicial | recursión, DP | 25.1, pp. 235-237 |
| Juego de nim, nim de misère | avanzado | xor | 25.2, pp. 237-238 |
| Teorema de Sprague-Grundy; números de Grundy; subjuegos | experto | 25.2 | 25.3, pp. 238-242 |

## Señales de reconocimiento
- Si dos jugadores alternan movimientos, sin azar, y piden quién gana jugando bien → clasifica cada estado como ganador o perdedor (p. 235).
- Si el juego consiste en quitar objetos de montones → nim, y gana quien mueve si el xor de los tamaños no es cero (p. 237).
- Si pide lo mismo pero gana quien no toma el último → nim de misère, con un caso especial cuando todos los montones tienen un solo objeto (p. 238).
- Si el juego tiene reglas distintas a las del nim → calcula números de Grundy para cada estado (p. 238).
- Si el juego se divide en subjuegos independientes → el número de Grundy del total es el xor de los de las partes (p. 241).
- Si el juego parte un montón en dos (juego de Grundy) → número de Grundy por el tamaño del montón (p. 242).

## Consejos del autor
- Un estado es ganador si desde él se puede pasar a un estado perdedor, y perdedor si todos sus movimientos van a ganadores (p. 235).
- El objetivo es hallar una estrategia que gane sin importar lo que haga el rival, si existe (p. 235).
- La estrategia general se obtiene del nim y se generaliza con Sprague-Grundy (p. 235).
- El número de Grundy de un estado equivale al tamaño de un montón de nim; cero significa que se pierde (p. 239).
- Para calcular un número de Grundy se toma el menor número no negativo que no aparece entre los de los estados alcanzables (mex) (p. 239).
- El capítulo no tiene ejercicios, pero trae varios ejemplos resueltos con laberintos y juegos de partición.

## Trampas y errores típicos
- No confundir el nim normal con el de misère: la estrategia cambia al final (p. 238).
- Si el juego no se divide en partes independientes, no se puede aplicar el xor de subjuegos (p. 241).
- Un estado sin movimientos tiene número de Grundy cero (p. 239).
