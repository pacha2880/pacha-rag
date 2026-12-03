---
clave: halim2020a-cap2-lineales
libro: Halim, Halim & Effendy (2020). Competitive Programming 4, Libro 1
capitulo: 2 Data Structures and Libraries (2.1 y 2.2, estructuras lineales)
paginas: 53-77
tipo: libro-ficha
nivel: inicial
temas: [Estructuras de Datos, Búsquedas y Ordenamientos, Manipulación de Bits, Implementación]
ver_tambien: [halim2020a-cap2-nolineales, halim2020a-cap3-divide-y-venceras, "Libro 2, Big Integer y aritmética modular"]
referencia: Halim, S., Halim, F. y Effendy, S. (2020). Competitive Programming 4: The Lower Bound of Programming Contests in the 2020s, Book 1. Edición de los autores (Lulu). https://cpbook.net
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Steven Halim, Felix Halim y Suhendry Effendy; no se reproduce su texto.
---

# Estructuras de datos lineales y librerías: guía de coach

## Para quién y cuándo
Para quien ya programa en un lenguaje y quiere dejar de reescribir lo que la librería estándar ya hace. Es lectura de primer año; conviene tenerla antes del capítulo 3.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Motivación: elegir la estructura correcta y usar la librería | inicial | ninguno | 2.1, pp. 53-54 |
| Arreglos, vectores, ordenar y buscar con la librería | inicial | ninguno | 2.2.1, pp. 55-58 |
| Ordenamientos especiales: contar inversiones, orden lineal | avanzado | ordenar, merge sort | 2.2.2, pp. 59-61 |
| Máscaras de bits (conjuntos pequeños como enteros) | inicial | binario | 2.2.3, pp. 62-65 |
| Enteros grandes (Python y Java) | inicial | ninguno | 2.2.4, pp. 66-68 |
| Listas enlazadas, pilas, colas, deque | inicial | ninguno | 2.2.5, pp. 69-70 |
| Problemas con pilas: paréntesis, notación postfija | inicial | pila | 2.2.6, pp. 71-77 |

## Señales de reconocimiento
- Si hay una colección de datos homogéneos con acceso por índice → arreglo o vector; declara el tamaño máximo con un pequeño margen (p. 55).
- Si hay que ordenar con varios criterios → sort de la librería con función de comparación propia (p. 56).
- Si hay un conjunto de pocos elementos que entra y sale de estados (hasta 32 o 64) → máscara de bits (p. 62).
- Si los números no caben en 64 bits → entero grande; Python lo trae nativo, Java tiene BigInteger, C++ no (p. 66).
- Si aparecen paréntesis o llaves que deben emparejarse, o una expresión en notación postfija → pila (p. 71).
- Si el rango de valores es pequeño y conocido (por ejemplo edades) → ordenar por conteo (p. 59).

## Consejos del autor
- Para competir basta conocer lo suficiente de cada estructura para elegirla bien: fortalezas, debilidades y costos; la teoría interna se puede hojear (p. 53).
- El autor admite que usar la cola de prioridad o los mapas sin entender su interior no es buena práctica, pero suele alcanzar (pp. 53-54).
- Memoriza la sintaxis de las operaciones más usadas de la librería para ahorrar tecleo, aunque el juez permita consultar la documentación (p. 127).
- Regla práctica para enteros grandes: si hay otro algoritmo con enteros nativos, úsalo; los enteros grandes son más lentos (p. 67).
- Python es la opción más cómoda para enteros grandes; estos problemas son menos frecuentes que antes porque ahora se prefiere la aritmética modular (p. 67).
- Las listas enlazadas casi nunca se usan en problemas; el libro las sustituye por vectores (p. 69).

## Trampas y errores típicos
- Errores de "uno de más o de menos" al indexar: de ahí el margen extra en los tamaños (p. 55).
- Módulo con negativos: el libro lo señala en un problema de ordenamiento (UVa 11321).
- Operaciones que deben ser O(1) sobre estructuras que no lo permiten: pide una lista o un deque (Kattis joinstrings, teque).
- Elegir un ordenamiento cuadrático: el libro los califica de muy lentos y los da por evitables en contests (p. 56).

## Problemas recomendados
- UVa 10038 - Jolly Jumpers (arreglo)
- UVa 10258 - Contest Scoreboard (ordenar por varios campos)
- UVa 11462 - Age Sort (ordenar por conteo)
- UVa 11933 - Splitting Numbers (máscara de bits, ejercicio simple)
- UVa 10925 - Krakovia (entero grande)
- UVa 00673 - Parentheses Balance (pila, clásico)
- UVa 00727 - Equation (de infija a postfija)
- Kattis joinstrings y teque (operaciones O(1) en estructuras lineales)
