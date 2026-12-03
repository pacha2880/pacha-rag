---
clave: halim2020b-cap5-ciclos-juegos-matrices
libro: Halim, Halim & Effendy (2020). Competitive Programming 4, Libro 2
capitulo: 5 Mathematics (5.6 Cycle-Finding, 5.7 Game Theory, 5.8 Matrix Power, 5.10 Notas)
paginas: 308-324
tipo: libro-ficha
nivel: avanzado
temas: [Matemáticas, Teoría de Juegos, Matrices, Ciclos, Exponenciación]
ver_tambien: [halim2020b-cap9-matematica-rara, halim2020b-cap5-teoria-numeros, halim2020b-cap9-optimizacion-dp]
referencia: Halim, S., Halim, F. y Effendy, S. (2020). Competitive Programming 4: The Lower Bound of Programming Contests in the 2020s, Book 2. Edición de los autores (Lulu). https://cpbook.net
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Steven Halim, Felix Halim y Suhendry Effendy; no se reproduce su texto.
---

# Ciclos, juegos y potencia de matrices: guía de coach

## Para quién y cuándo
Para quien ya domina aritmética modular y DP, y quiere tres técnicas cortas pero muy rentables. Son secciones pequeñas del capítulo (juntas son pocos problemas del libro), pero la potencia de matrices ayuda en DP con límites gigantes. Léelo después de teoría de números.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Detección de ciclos con estructuras de datos | inicial | tablas hash o arreglos | 5.6.2, pp. 308-309 |
| Algoritmo de Floyd (liebre y tortuga), memoria constante | avanzado | 5.6.2 | 5.6.3, pp. 309-311 |
| Juegos de dos jugadores: árbol de decisión y minimax | avanzado | recursión, DP | 5.7, pp. 312-314 |
| Atajos matemáticos para juegos | avanzado | árbol de decisión | 5.7, p. 314 |
| Potencia modular (exponenciación rápida) | inicial | módulo | 5.8.2, p. 316 |
| Potencia de matrices y aceleración de DP lineal | avanzado | multiplicación de matrices | 5.8.3-5.8.4, pp. 317-320 |

## Señales de reconocimiento
- Si se itera una función sobre un dominio finito y piden el inicio o la longitud de un ciclo → detección de ciclos (p. 308).
- Si el dominio es grande y la memoria da igual → guarda índices en una tabla hash; si la memoria importa, Floyd (pp. 308-309).
- Si preguntan si el jugador inicial tiene jugada ganadora con juego perfecto → árbol de decisión; DP si los estados se repiten (p. 312).
- Si el árbol del juego es enorme pero los estados son numéricos → busca una propiedad matemática que lo resuma (p. 314).
- Si el exponente es gigante, como 10^9 → hace falta solución logarítmica; el autor lo señala como pista de enunciado (p. 315).
- Si necesitas un término lejano de una recurrencia lineal, como Fibonacci → potencia de matrices (pp. 315-318).
- Si piden el número de caminos de longitud L en un grafo → matriz de adyacencia elevada a L (p. 315).

## Consejos del autor
- Cuando la entrada es "gigantesca" como mil millones, el autor sugiere buscar una solución logarítmica: log2(10^9) son solo unos 30 pasos (p. 315).
- Si necesitas todos los Fibonacci hasta n, usa DP lineal; la potencia de matrices es para un solo valor (p. 315).
- La potencia modular importa más cada año, porque con enteros grandes la solución es lenta (p. 316).
- En ICPC, procura tener al menos un matemático fuerte en el equipo: de un set de problemas solo saldrán uno o dos de este tipo (p. 324).
- Fuentes para practicar más: Project Euler y Brilliant, junto con libros de teoría de números (p. 324).

## Trampas y errores típicos
- El costo es O(n³ log p): solo sirve con matrices chicas (p. 315).
- El estado de un juego a veces permite descartar un parámetro; el libro lo muestra con Euclid's Game (p. 313).

## Problemas recomendados
- UVa 00350 - Pseudo-Random Numbers (ciclos)
- Kattis euclidsgame / UVa 10368 - Euclid's Game
- UVa 00847 - A Multiplication Game
- UVa 10165 - Stone Game (Nim clásico; ver 9.16)
- UVa 01230 - MODEX (potencia modular)
- UVa 10229 - Modular Fibonacci
