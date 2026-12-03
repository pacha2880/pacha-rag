---
clave: halim2020b-cap6-hashing-anagramas-palindromos
libro: Halim, Halim & Effendy (2020). Competitive Programming 4, Libro 2
capitulo: 6 String Processing (6.6 String Matching with Hashing, 6.7 Anagram and Palindrome, 6.9 Notas)
paginas: 355-364
tipo: libro-ficha
nivel: avanzado
temas: [Cadenas, Hashing, Palíndromos, Anagramas, Programación Dinámica]
ver_tambien: [halim2020b-cap6-busqueda-patrones, halim2020b-cap6-sufijos, halim2020b-cap6-adhoc-dp]
referencia: Halim, S., Halim, F. y Effendy, S. (2020). Competitive Programming 4: The Lower Bound of Programming Contests in the 2020s, Book 2. Edición de los autores (Lulu). https://cpbook.net
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Steven Halim, Felix Halim y Suhendry Effendy; no se reproduce su texto.
---

# Hashing de cadenas, anagramas y palíndromos: guía de coach

## Para quién y cuándo
Para quien ya conoce KMP y quiere una herramienta flexible para comparar subcadenas, y para quien necesita los patrones clásicos de anagrama y palíndromo. Léelo después de búsqueda de patrones.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Hash de una cadena y hash rodante | avanzado | aritmética modular | 6.6.1-6.6.2, pp. 355-356 |
| Rabin-Karp | avanzado | hash rodante | 6.6.3, pp. 357 |
| Probabilidad de colisión | avanzado | probabilidad básica | 6.6.4, p. 358 |
| Anagramas: ordenar o tabla de frecuencias | inicial | ordenamiento | 6.7.1, p. 359 |
| Palíndromos: revisión, contar subcadenas con DP, hacer uno con DP | avanzado | DP | 6.7.2, pp. 359-362 |

## Señales de reconocimiento
- Si hay que comparar muchas veces subcadenas de una misma cadena → hashing, con comparación en O(1) tras O(n) de preparación (p. 355).
- Si KMP es difícil de modificar para la variante del enunciado → hashing con hash rodante, que el autor propone para variantes de matching (p. 357).
- Si piden contar cuántas subcadenas son palíndromos, o parejas de subcadenas iguales → hashing o DP cuadrática (p. 357, p. 360).
- Si preguntan si dos palabras son anagramas → ordenar, o tabla de frecuencias si el alfabeto es pequeño (p. 359).
- Si piden el palíndromo más largo que se puede formar borrando caracteres, o el costo de convertir en palíndromo → DP sobre el intervalo (l, r), parecida a edición (p. 360).
- Si necesitas saber si k cadenas son todas distintas → cuidado con la colisión de un solo hash (p. 358).

## Consejos del autor
- Una ventaja de aprender hashing: resuelve variantes de matching donde KMP no se modifica con facilidad (p. 357).
- Con un módulo de unos 10^9, comparar solo dos cadenas tiene colisión casi nula, pero con 10^5 cadenas la colisión ronda el 99%: el caso de varias cadenas es el peligroso (p. 358).
- Para reducir colisiones: un módulo más grande (con 64 bits, cuidando el desborde) o, mejor, varios hashes con distintos parámetros; basta con dos (p. 358).
- Convierte a 64 bits antes de multiplicar para evitar desborde al calcular hashes (p. 358).
- La mayoría de los ejercicios de hashing tienen una solución alternativa; prueba con KMP o arreglo de sufijos también (p. 358).
- Los DP clásicos de cadenas ya no son tan frecuentes; el libro dice que los palíndromos y anagramas son "no tan raros" (p. 359).

## Trampas y errores típicos
- Con un único módulo cercano a 10^9, comparar muchas cadenas entre sí produce colisiones casi seguras (p. 358).
- Un desborde de 32 bits al multiplicar corrompe el hash sin avisar (p. 358).

## Problemas recomendados
- Kattis stringmatching (Rabin-Karp o KMP)
- UVa 11475 - Extend to Palindromes
- UVa 12467 - Secret Word
- Kattis hashing
- UVa 00195 - Anagram
- UVa 00401 - Palindromes
- UVa 11151 - Longest Palindrome (DP)
