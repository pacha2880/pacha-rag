---
clave: halim2020a-cap2-nolineales
libro: Halim, Halim & Effendy (2020). Competitive Programming 4, Libro 1
capitulo: 2 Data Structures and Libraries (2.3, estructuras no lineales)
paginas: 78-93
tipo: libro-ficha
nivel: inicial
temas: [Estructuras de Datos, Colas de Prioridad, Tablas Hash, Árboles de Búsqueda]
ver_tambien: [halim2020a-cap2-lineales, halim2020a-cap2-propias, halim2020a-cap4-caminos-minimos]
referencia: Halim, S., Halim, F. y Effendy, S. (2020). Competitive Programming 4: The Lower Bound of Programming Contests in the 2020s, Book 1. Edición de los autores (Lulu). https://cpbook.net
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Steven Halim, Felix Halim y Suhendry Effendy; no se reproduce su texto.
---

# Estructuras no lineales con librería: guía de coach

## Para quién y cuándo
Para quien ya usa arreglos y ordenamientos y necesita insertar, borrar y consultar datos dinámicos de forma rápida. Es la parte del capítulo 2 que más reaparece en grafos (Dijkstra, Prim) y en greedy.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Cola de prioridad (heap binario) | inicial | arreglos | 2.3.1, pp. 78-80 |
| Tabla hash y tabla de acceso directo | inicial | arreglos | 2.3.2, pp. 81-83 |
| Árbol de búsqueda balanceado (map, set) | inicial | ordenar, búsqueda binaria | 2.3.3, pp. 84-86 |
| Árbol de estadísticos de orden (extensión de C++) | avanzado | árbol balanceado | 2.3.4, pp. 87-93 |

## Señales de reconocimiento
- Si hay que sacar siempre "el mejor elemento actual" con inserciones entre medio → cola de prioridad (p. 78).
- Si necesitas asociar claves con datos y el orden de las claves no importa → tabla hash (unordered_map en C++, dict en Python) (p. 81).
- Si las claves son caracteres o enteros chicos → arreglo de acceso directo, más simple que una tabla hash (p. 82).
- Si necesitas orden, predecesor, sucesor o rangos de claves → map o set balanceado (lower_bound, upper_bound) (p. 85).
- Si piden la k-ésima posición o el rango de un elemento en un conjunto que cambia → árbol de estadísticos de orden (p. 87).

## Consejos del autor
- Preferir tabla hash al map si el orden no importa y las claves son tipos simples; en el ejemplo del libro, cambiar de set a unordered_set baja un problema de unos 0.8 s a unos 0.4 s (p. 82).
- Cuando sea posible, usa la tabla de acceso directo en vez de una hash (p. 82).
- Con n hasta un millón la diferencia entre hash O(1) esperado y árbol O(log n) es pequeña; la hash solo vale la pena en problemas muy ajustados de tiempo (p. 82).
- Fija el tamaño inicial de la hash en torno al doble del máximo de elementos para evitar rehashing (p. 82).
- Implementar un árbol balanceado propio es tedioso y propenso a errores en un contest; usa la librería o una biblioteca preparada de antemano (p. 84).
- Para una salida única y ordenada, ordenar un vector y quitar duplicados es más rápido que guardar todo en un set (p. 85).

## Trampas y errores típicos
- Cuidado con la cola de prioridad por defecto: en C++ entrega primero el máximo y en Java el mínimo (p. 79).
- Duplicados: set no los admite; hay que usar multiset (p. 84).
- Claves compuestas (pares, tuplas) en una tabla hash: el libro avisa que diseñar un buen hash para objetos complejos es difícil (p. 81).

## Problemas recomendados
- UVa 11849 - CD / Kattis cd (hash frente a árbol, p. 82)
- UVa 10815 - Andy's First Dictionary (set y cadenas)
- UVa 00978 - Lemmings Battle (multiset)
- UVa 01203 - Argus (cola de prioridad)
- UVa 00499 - What's The Frequency (acceso directo, claves ASCII)
- UVa 10260 - Soundex (acceso directo)
- UVa 11286 - Conformity (hash con claves compuestas)
- Kattis doctorkattis (cola de prioridad máxima)
