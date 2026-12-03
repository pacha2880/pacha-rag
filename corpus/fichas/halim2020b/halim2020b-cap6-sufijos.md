---
clave: halim2020b-cap6-sufijos
libro: Halim, Halim & Effendy (2020). Competitive Programming 4, Libro 2
capitulo: 6 String Processing (6.5 Suffix Trie/Tree/Array)
paginas: 338-354
tipo: libro-ficha
nivel: experto
temas: [Cadenas, Estructuras de Datos, Arreglo de Sufijos, Trie]
ver_tambien: [halim2020b-cap6-busqueda-patrones, halim2020b-cap6-hashing-anagramas-palindromos, halim2020b-cap9-rmq-raiz-hld]
referencia: Halim, S., Halim, F. y Effendy, S. (2020). Competitive Programming 4: The Lower Bound of Programming Contests in the 2020s, Book 2. Edición de los autores (Lulu). https://cpbook.net
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Steven Halim, Felix Halim y Suhendry Effendy; no se reproduce su texto.
---

# Trie, árbol y arreglo de sufijos: guía de coach

## Para quién y cuándo
Para equipos que ya dominan KMP y hashing y pelean los problemas de cadenas largas con muchas consultas. Es el tema más pesado del capítulo 6. El autor dice que conviene resolver todos los ejercicios de esta sección, aunque son pocos.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Trie y trie de sufijos como diccionario | avanzado | árboles, cadenas | 6.5.1, pp. 338-340 |
| Árbol de sufijos | experto | trie de sufijos | 6.5.2, pp. 340-341 |
| Aplicaciones: búsqueda, subcadena repetida más larga, subcadena común más larga | experto | árbol de sufijos | 6.5.3, pp. 341-343 |
| Arreglo de sufijos: construcción y LCP | experto | ordenamiento, cadenas | 6.5.4, pp. 343-351 |
| Aplicaciones del arreglo de sufijos | experto | 6.5.4 | 6.5.5, pp. 351-354 |

## Señales de reconocimiento
- Si hay un diccionario de palabras y se consulta si una existe → trie; consultar cuesta lo que mide la palabra (p. 339).
- Si el texto es fijo y llegan muchas consultas de patrón → arreglo de sufijos, con búsqueda por la longitud del patrón y el log del texto (p. 351).
- Si piden la subcadena repetida más larga (o repetida k veces) → arreglo de sufijos con LCP (p. 352).
- Si piden la subcadena común más larga entre dos o más cadenas → concatena con separadores y usa el arreglo de sufijos con LCP (p. 352).
- Si necesitas comparar muchos pares de sufijos o consultar rangos de LCP → combina arreglo de sufijos con árbol de segmentos o sparse table (p. 354).
- Si piden la rotación lexicográficamente mínima de una cadena circular → es un caso clásico del arreglo de sufijos (p. 354).

## Consejos del autor
- El árbol de sufijos en tiempo lineal es complejo y arriesgado en concurso; el autor recomienda el arreglo de sufijos, que hace lo mismo y es mucho más simple de escribir y usar (p. 343).
- La construcción O(n log n) del arreglo basta: en concurso la diferencia con O(n) no es grande (p. 343).
- Si te toca construir un arreglo de sufijos, ten cuidado con el símbolo terminador (p. 354).
- Para un texto largo y muchas consultas de matching, el autor prefiere el arreglo de sufijos sobre KMP (p. 364).
- Los problemas con trie como subrutina más difíciles están en la sección 8.7 (p. 354).
- Los problemas resolubles con árbol de sufijos se pueden resolver con arreglo de sufijos; no hace falta aprender el árbol para practicar (p. 354).

## Trampas y errores típicos
- El terminador de la cadena (el "$") es fuente típica de errores al construir el arreglo (p. 354).
- La construcción más sencilla en O(n log n) puede dar TLE si la cadena es enorme y el límite justo (adaptación).

## Problemas recomendados
- Kattis suffixsorting (construcción básica)
- UVa 11512 - GATTACA (subcadena repetida más larga)
- UVa 01584 - Circular Sequence (rotación mínima)
- Kattis buzzwords / UVa 11855 (repetida X veces)
- UVa 01254 - Top 10 (arreglo de sufijos con rangos)
- Kattis automatictrading
- IOI 2008 - Type Printer (recorrido del trie)
