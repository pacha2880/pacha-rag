---
clave: laaksonen2020-cap24
libro: Laaksonen (2020). Competitive Programmer's Handbook
capitulo: 24 Probability
paginas: 225-234
tipo: libro-ficha
nivel: mixto
temas: [Probabilidad, Matemáticas, Algoritmos Aleatorizados, Cadenas de Markov]
ver_tambien: [laaksonen2020-cap23, laaksonen2020-cap7, laaksonen2020-cap26]
referencia: Laaksonen, A. Competitive Programmer's Handbook (versión consultada: borrador del 3 de julio de 2018). https://cses.fi/book/book.pdf
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Antti Laaksonen; no se reproduce su texto.
---

# Probabilidad: guía de coach

## Para quién y cuándo
Para quien ya hace DP y conoce matrices (caps. 7 y 23). Los problemas de probabilidad y valor esperado son poco frecuentes pero casi siempre se resuelven con DP; si llevas pocas sesiones de entrenamiento, déjalo para después. La sección de algoritmos aleatorizados es útil antes, porque explica los dos tipos de aleatoriedad que verás en soluciones.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Cálculo de probabilidades, espacio de eventos | inicial | secundaria | 24.1, p. 225 |
| Eventos: complemento, unión, condicionada, independencia | inicial | 24.1 | 24.2, pp. 226-228 |
| Variables aleatorias y valor esperado | avanzado | 24.2 | 24.3, pp. 228-230 |
| Cadenas de Markov | avanzado | cap. 23 | 24.4, pp. 230-231 |
| Algoritmos aleatorizados: Monte Carlo y Las Vegas | avanzado | 24.3 | 24.5, pp. 231-234 |

## Señales de reconocimiento
- Si el enunciado pide la probabilidad de un evento con dados, cartas o monedas → calcula casos favorables entre posibles (p. 225).
- Si hay sucesos que dependen unos de otros → probabilidad condicionada (p. 227).
- Si piden el valor esperado de algo → variable aleatoria, a menudo con DP (p. 228).
- Si el sistema pasa entre estados con probabilidades fijas durante muchos pasos → cadena de Markov (p. 230).
- Si necesitas el k-ésimo menor sin ordenar → quickselect, un algoritmo Las Vegas (p. 232).
- Si hay que verificar un producto de matrices más rápido que recalcularlo → algoritmo Monte Carlo O(n^2) (p. 233).
- Si hay que colorear un grafo cumpliendo una condición y existen muchas soluciones → generar al azar y verificar (p. 233).

## Consejos del autor
- Un algoritmo Monte Carlo puede equivocarse con probabilidad pequeña, pero su tiempo es fijo; un Las Vegas siempre acierta, pero su tiempo varía (p. 231).
- En quickselect, el peor caso cuadrático existe pero la probabilidad de que ocurra es tan pequeña que no se ve en la práctica (p. 232).
- En el algoritmo de verificación de matrices, la probabilidad de error es muy baja en la práctica (p. 233).
- Una cadena de Markov se simula en O(n^2 m) pasos, o se acelera con potencia de matrices en O(n^3 log m) (p. 231).
- Con la linealidad del valor esperado, una suma de variables se puede calcular sin conocer su dependencia (p. 229) **(adaptación)**.

## Trampas y errores típicos
- La probabilidad de un evento está entre 0 y 1; si te sale otra cosa, hay un error (p. 225).
- Para eventos que no son independientes, no multipliques probabilidades sin condicionar (p. 227).
- Un algoritmo aleatorizado sin semilla controlada es difícil de depurar **(adaptación)**.
