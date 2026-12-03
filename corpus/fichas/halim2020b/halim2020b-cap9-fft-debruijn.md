---
clave: halim2020b-cap9-fft-debruijn
libro: Halim, Halim & Effendy (2020). Competitive Programming 4, Libro 2
capitulo: 9 Rare Topics (9.10 De Bruijn Sequence, 9.11 Fast Fourier Transform)
paginas: 505-527
tipo: libro-ficha
nivel: experto
temas: [Matemáticas, FFT, Polinomios, Cadenas, Grafos Eulerianos]
ver_tambien: [halim2020b-cap9-matematica-rara, halim2020b-cap5-teoria-numeros]
referencia: Halim, S., Halim, F. y Effendy, S. (2020). Competitive Programming 4: The Lower Bound of Programming Contests in the 2020s, Book 2. Edición de los autores (Lulu). https://cpbook.net
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Steven Halim, Felix Halim y Suhendry Effendy; no se reproduce su texto.
---

# Secuencia de De Bruijn y FFT: guía de coach

## Para quién y cuándo
Para equipos que pelean podio o mundial y ya tienen sólidos los números complejos, la aritmética modular y la multiplicación de polinomios ingenua. La FFT es la sección más larga del capítulo 9 (unas veinte páginas), así que reserva tiempo. En la rúbrica de la tesis, la FFT es "experto" de manual.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Secuencia de De Bruijn y su relación con ciclos eulerianos | experto | grafos eulerianos | 9.10, pp. 505-507 |
| Multiplicación rápida de polinomios con FFT | experto | polinomios, números complejos, divide y vencerás | 9.11, pp. 508-514 |
| Implementación y trucos de la FFT | experto | 9.11 inicial | 9.11, pp. 514-520 |
| Aplicaciones de la FFT (convolución con frecuencias, emparejamiento) | experto | 9.11 | 9.11, pp. 521-527 |

## Señales de reconocimiento
- Si piden la cadena circular más corta que contiene todas las cadenas posibles de longitud n sobre un alfabeto → secuencia de De Bruijn (p. 505).
- Si hay que multiplicar dos polinomios de grado grande, y O(n²) da TLE → FFT, que lo hace en O(n log n) (p. 508).
- Si el problema cuenta pares o ternas cuya suma cae en cierto valor, con valores en un rango acotado → cuenta frecuencias y haz su convolución con FFT; el libro usa esto en sus ejercicios (p. 526).
- Si hay que convolucionar una secuencia con su reverso → patrón que reaparece en las aplicaciones de la FFT (p. 520).
- Si el problema pide enteros muy grandes multiplicados → multiplicación de polinomios por FFT (adaptación).

## Consejos del autor
- La sección de FFT se titula "Fast Polynomial Multiplication" en realidad: en competencia se usa casi solo para multiplicar polinomios (p. 508).
- La FFT es un "problema ad hoc raro", según la tabla del capítulo (p. 482).
- Hay un caso con ceros en la secuencia que hay que manejar con cuidado (p. 520).
- En los ejercicios, trata las frecuencias con desplazamiento para soportar valores negativos (p. 527).
- El autor no incluye código para casi ningún tema de este capítulo; prepara tu propia biblioteca de FFT antes del concurso (adaptación).

## Trampas y errores típicos
- Los ceros en un arreglo exigen tratamiento especial en las aplicaciones de la FFT (p. 520).
- Con coma flotante la FFT puede acumular error; si el problema pide exactitud con módulo, hace falta una variante entera (adaptación).

## Problemas recomendados
- Kattis polymul2 (multiplicación básica; ver polymul1)
- Kattis aplusb
- Kattis figurinefigures
- Kattis golfbot
- UVa 10506 - The Ouroboros Problem (De Bruijn)
- UVa 10040 - Ouroboros Snake
