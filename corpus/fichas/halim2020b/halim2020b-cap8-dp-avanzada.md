---
clave: halim2020b-cap8-dp-avanzada
libro: Halim, Halim & Effendy (2020). Competitive Programming 4, Libro 2
capitulo: 8 More Advanced Topics (8.3 More Advanced DP Techniques)
paginas: 411-419
tipo: libro-ficha
nivel: avanzado
temas: [Programación Dinámica, Bitmask, Optimización, Estrategia]
ver_tambien: [halim2020b-cap9-optimizacion-dp, halim2020a-cap3, halim2020b-cap6-adhoc-dp]
referencia: Halim, S., Halim, F. y Effendy, S. (2020). Competitive Programming 4: The Lower Bound of Programming Contests in the 2020s, Book 2. Edición de los autores (Lulu). https://cpbook.net
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Steven Halim, Felix Halim y Suhendry Effendy; no se reproduce su texto.
---

# DP avanzada: técnicas para MLE y TLE, guía de coach

## Para quién y cuándo
Para quien ya resuelve DP clásica y se encuentra con problemas cuya solución "correcta" da MLE o TLE. El autor dice que muchas de estas técnicas se usan en IOI e ICPC, así que hay que dominar la sección para competir en serio. Léela después de 8.2 y de los DP del cap. 3.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| DP con bitmask | avanzado | bitmask, DP | 8.3.1, pp. 411-412 |
| Lista de parámetros comunes de DP | avanzado | DP del cap. 3 | 8.3.2, p. 412 |
| Parámetros negativos con desplazamiento | avanzado | DP | 8.3.3, pp. 412-414 |
| MLE/TLE: mejor representación del estado | avanzado | DP | 8.3.4, pp. 414-415 |
| Quitar un parámetro y recuperarlo de los otros | avanzado | DP | 8.3.5, pp. 415-416 |
| Varios casos de prueba sin reiniciar la memo | avanzado | DP top-down | 8.3.6, p. 416 |
| Árbol balanceado o hash como memo | avanzado | DP top-down | 8.3.7, p. 417 |
| Búsqueda binaria en la transición | avanzado | DP, orden | 8.3.8, p. 417 |
| Otras técnicas de DP | mixto | ver índice | 8.3.9, pp. 418-419 |

## Señales de reconocimiento
- Si el estado incluye un conjunto pequeño (hasta unos 20 elementos) → bitmask como índice de la tabla (p. 411).
- Si piden emparejamiento mínimo en un grafo general pequeño → DP con bitmask (pp. 411-412).
- Si un parámetro puede ser negativo → suma un desplazamiento para que sea índice válido (p. 412).
- Si la tabla es demasiado grande en memoria o tiempo → busca una representación de estado mejor, o suelta un parámetro que se recupera de los otros (pp. 414-415).
- Si hay muchos casos de prueba y reiniciar la memo es lo caro → guarda en qué caso se visitó cada estado (p. 416).
- Si la transición es un bucle sobre datos ordenados y da TLE → binaria sobre la transición (p. 417).

## Consejos del autor
- Con experiencia, tendrás una lista de parámetros habituales para estados de DP; prueba primero esa lista con un problema nuevo (p. 412).
- Los DP más difíciles suelen combinar dos o más de esos parámetros; resuelve los problemas de la sección para ganar práctica (p. 412).
- Usar árbol balanceado o tabla hash como memo es "último recurso" y rara vez sirve por la constante alta (p. 417).
- Un parámetro estilo mochila no es amigable con DP si su rango es grande (p. 412).
- En IOI, ICPC y otros concursos se usan estas técnicas con frecuencia (p. 411).
- Lee con atención las palabras clave del enunciado, como "orden no decreciente", que delata la binaria en la transición (p. 417).

## Trampas y errores típicos
- Reiniciar la memo en cada caso de prueba puede costar un tiempo enorme, p. ej. 8 millones de operaciones con 200 casos de n = 2000 (p. 416).
- Los índices de la tabla no pueden ser negativos (p. 412).
- El DP bottom-up recorre todos los estados; el top-down puede visitar solo algunos (p. 417).

## Problemas recomendados
- UVa 10911 - Forming Quiz Teams (bitmask)
- UVa 01238 - Free Parentheses (desplazamiento)
- UVa 01231 - ACORN (estado mejor)
- UVa 01172 - The Bridges of Brooklyn
- UVa 11432 - Busy Programmer
- Kattis busticket (binaria en la transición)
- Kattis woodensigns (hash como memo)
