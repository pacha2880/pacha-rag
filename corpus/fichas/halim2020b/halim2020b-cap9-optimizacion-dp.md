---
clave: halim2020b-cap9-optimizacion-dp
libro: Halim, Halim & Effendy (2020). Competitive Programming 4, Libro 2
capitulo: 9 Rare Topics (9.23 Dynamic Programming Optimization)
paginas: 558-565
tipo: libro-ficha
nivel: experto
temas: [Programación Dinámica, Optimización, Geometría, Divide y Vencerás]
ver_tambien: [halim2020b-cap8-dp-avanzada, halim2020a-cap3, halim2020b-cap9-geometria-ia-clasicos]
referencia: Halim, S., Halim, F. y Effendy, S. (2020). Competitive Programming 4: The Lower Bound of Programming Contests in the 2020s, Book 2. Edición de los autores (Lulu). https://cpbook.net
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Steven Halim, Felix Halim y Suhendry Effendy; no se reproduce su texto.
---

# Optimización de DP: guía de coach

## Para quién y cuándo
Para quien ya resuelve DP difícil con bitmask y estados compuestos (sección 8.3) y se topa con una recurrencia cuya solución O(N²) o O(N³) es demasiado lenta. El autor la califica como "técnicas raras y difíciles de DP"; en la rúbrica de la tesis, las optimizaciones de DP son experto. Una sola sección que concentra varias técnicas.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Truco de la cápsula convexa (rectas por consulta) | experto | DP lineal, geometría básica | 9.23, pp. 558-562 |
| Mejoras O(N log N) y O(N) con monotonía | experto | truco anterior | 9.23, pp. 560-562 |
| Optimización por divide y vencerás | experto | DP con dos parámetros | 9.23, pp. 562-564 |
| Optimización de Knuth | experto | DP sobre intervalos | 9.23, pp. 564-565 |

## Señales de reconocimiento
- Si la DP tiene la forma "mínimo sobre j anteriores de dp(j) más un producto entre una función de i y otra de j" → cada j es una recta y evaluar es buscar el mínimo entre rectas; se acelera con el truco de la cápsula convexa (p. 558).
- Si el óptimo de cada estado crece de forma monótona con el parámetro → optimización por divide y vencerás, que reduce la dimensión de la transición (p. 562).
- Si es una DP sobre intervalos clásica, como cortar palos o árbol binario de búsqueda óptimo, con O(N³) → optimización de Knuth para llegar a O(N²) (p. 564).
- Si el problema tiene una propiedad verificable con casos pequeños → pruébala en el concurso en vez de demostrarla formalmente (p. 563).

## Consejos del autor
- Es "raro y difícil": el autor lo ubica entre los temas que casi nunca salen, pero cuando salen separan a los equipos (p. 482).
- A menudo no hace falta demostrar formalmente la propiedad en concurso; basta verificar que se cumple (p. 563).
- Una buena ruta de estudio es resolver primero la DP ingenua y luego buscar la propiedad de monotonía (adaptación).
- No confundas el truco de la cápsula convexa con el algoritmo geométrico de cápsula convexa del capítulo 7: solo comparten nombre (p. 558).

## Trampas y errores típicos
- Aplicar la optimización sin que se cumpla la condición de monotonía da respuestas erróneas; cada técnica trae su condición (pp. 560-565).
- En Knuth, el índice óptimo solo itera entre los óptimos de los intervalos vecinos, no sobre todo el rango (p. 564).

## Problemas recomendados
- UVa 10003 - Cutting Sticks
- UVa 10304 - Optimal Binary Search Tree (Knuth)
- Kattis coveredwalkway
- Kattis money
