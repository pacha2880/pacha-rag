---
clave: halim2020b-cap6-busqueda-patrones
libro: Halim, Halim & Effendy (2020). Competitive Programming 4, Libro 2
capitulo: 6 String Processing (6.4 String Matching)
paginas: 333-337
tipo: libro-ficha
nivel: avanzado
temas: [Cadenas, Búsqueda de Patrones, KMP]
ver_tambien: [halim2020b-cap6-sufijos, halim2020b-cap6-hashing-anagramas-palindromos]
referencia: Halim, S., Halim, F. y Effendy, S. (2020). Competitive Programming 4: The Lower Bound of Programming Contests in the 2020s, Book 2. Edición de los autores (Lulu). https://cpbook.net
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Steven Halim, Felix Halim y Suhendry Effendy; no se reproduce su texto.
---

# Búsqueda de patrones en cadenas: guía de coach

## Para quién y cuándo
Para quien ya resuelve ad hoc de cadenas y quiere encontrar un patrón en un texto largo. Es una sección corta y muy útil; léela antes de suffix array y hashing, que dependen de la misma idea.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Soluciones con la biblioteca estándar | inicial | cadenas básicas | 6.4.1, p. 333 |
| Algoritmo KMP | avanzado | bucles, arreglos | 6.4.2, pp. 333-336 |
| Búsqueda en una cuadrícula 2D | inicial | búsqueda completa | 6.4.3, pp. 336-337 |

## Señales de reconocimiento
- Si basta saber si una cadena aparece dentro de otra, o dónde → empieza por la función de búsqueda de tu biblioteca (p. 333).
- Si el requisito de coincidencia se modifica y aun así hace falta velocidad → KMP, que se adapta mejor que la biblioteca (p. 364).
- Si el texto es largo y llegan muchísimas consultas sobre él → el autor recomienda suffix array (p. 364).
- Si hay que hallar un patrón en una cuadrícula de letras → retroceso (backtracking) si es pequeña o si el patrón puede doblar; con cuadrícula grande y patrón recto, un matching 1D por fila, columna y diagonal (p. 336).

## Consejos del autor
- Para problemas típicos de concurso, KMP es suficientemente rápido; en las pruebas del autor su código fue algo más veloz que las rutinas de biblioteca de C, C++, Java, Python y OCaml (p. 364).
- Si tu requisito de coincidencia se modifica pero necesitas rendimiento, entonces vale la pena saber KMP a fondo (p. 364).
- Si necesitas más velocidad, con un texto largo y muchas consultas, pasa a suffix array (sección 6.5.4) (p. 364).
- Hay otros algoritmos de matching que el libro no desarrolla (Boyer-Moore, Z, Aho-Corasick, autómatas finitos); el autor invita a explorarlos por tu cuenta (p. 364).

## Trampas y errores típicos
- En una cuadrícula, el patrón puede ir en 4 u 8 direcciones y recto o doblado; lee cuál se pide. El retroceso es exponencial, así que solo sirve en cuadrículas pequeñas (p. 336).
- Muchos problemas de matching de nivel inicial se resuelven con la biblioteca; no reimplementes KMP si no hace falta (adaptación).

## Problemas recomendados
- Kattis quiteaproblem (búsqueda por línea)
- UVa 10010 - Where's Waldorf? (cuadrícula 2D)
- Kattis stringmatching (KMP o Rabin-Karp)
- UVa 12467 - Secret Word (bordes de KMP)
- UVa 11475 - Extend to Palindromes
