---
clave: laaksonen2020-cap22
libro: Laaksonen (2020). Competitive Programmer's Handbook
capitulo: 22 Combinatorics
paginas: 207-216
tipo: libro-ficha
nivel: mixto
temas: [Combinatoria, Matemáticas, Conteo]
ver_tambien: [laaksonen2020-cap21, laaksonen2020-cap7, laaksonen2020-cap23]
referencia: Laaksonen, A. Competitive Programmer's Handbook (versión consultada: borrador del 3 de julio de 2018). https://cses.fi/book/book.pdf
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Antti Laaksonen; no se reproduce su texto.
---

# Combinatoria: guía de coach

## Para quién y cuándo
Para quien ya maneja aritmética modular (caps. 1 y 21) y DP de conteo (cap. 7). Los coeficientes binomiales son de primer año; Catalan e inclusión-exclusión son avanzados; Burnside y Cayley son raros y de nivel experto. Estudia el capítulo cuando los problemas pidan "cuántas formas" con respuesta módulo un primo.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Coeficientes binomiales, modelo de cajas y bolas, multinomiales | inicial | cap. 21 | 22.1, pp. 208-210 |
| Números de Catalan: paréntesis y árboles | avanzado | 22.1 | 22.2, pp. 210-212 |
| Inclusión-exclusión y desarreglos | avanzado | 22.1 | 22.3, pp. 212-214 |
| Lema de Burnside: contar sin simetrías repetidas | experto | 22.3, mcd | 22.4, pp. 214-215 |
| Fórmula de Cayley y códigos de Prüfer | experto | árboles | 22.5, pp. 215-216 |

## Señales de reconocimiento
- Si hay que elegir k elementos de n sin importar el orden → coeficiente binomial (p. 208).
- Si hay que repartir objetos en cajas, con o sin límite por caja → modelo de cajas y bolas, tres escenarios (p. 209).
- Si cuentas expresiones de paréntesis válidas, árboles binarios o árboles enraizados → Catalan (pp. 210-212).
- Si cuentas la unión de varios conjuntos conociendo sus intersecciones → inclusión-exclusión (p. 212).
- Si cuentas permutaciones donde ningún elemento queda en su lugar → desarreglos (p. 213).
- Si cuentas collares o configuraciones que se consideran iguales al rotarlas → Burnside (p. 214).
- Si cuentas árboles etiquetados con n nodos → fórmula de Cayley, n elevado a n - 2 (p. 215).

## Consejos del autor
- Muchos problemas combinatorios se resuelven primero con una función recursiva; luego se busca una fórmula cerrada si existe (p. 207).
- El objetivo es contar de forma eficiente, sin generar cada combinación (p. 207).
- Los coeficientes binomiales se pueden calcular con una recurrencia o con factoriales; elige según el tamaño de n y si piden módulo (p. 208).
- Los números de Catalan tienen dos fórmulas, una con suma y otra con binomiales (p. 211).
- Los desarreglos admiten solución por inclusión-exclusión o por una recurrencia directa (p. 213).

## Trampas y errores típicos
- Verifica en los modelos de cajas y bolas cuál escenario es el tuyo: se cuentan distinto si las cajas admiten varias bolas o no (p. 209).
- Las fórmulas con factoriales exigen dividir bajo módulo, o sea inverso modular (cap. 21, p. 203) **(adaptación)**.
- El capítulo no trae lista de problemas.
