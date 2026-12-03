---
clave: laaksonen2020-cap10
libro: Laaksonen (2020). Competitive Programmer's Handbook
capitulo: 10 Bit manipulation
paginas: 95-106
tipo: libro-ficha
nivel: mixto
temas: [Manipulación de Bits, Programación Dinámica, Búsqueda Completa, Matemáticas]
ver_tambien: [laaksonen2020-cap5, laaksonen2020-cap7, laaksonen2020-cap9, laaksonen2020-cap19]
referencia: Laaksonen, A. Competitive Programmer's Handbook (versión consultada: borrador del 3 de julio de 2018). https://cses.fi/book/book.pdf
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Antti Laaksonen; no se reproduce su texto.
---

# Manipulación de bits: guía de coach

## Para quién y cuándo
Para quien ya entiende subconjuntos (cap. 5) y DP (cap. 7). Las operaciones básicas son de primer año; la DP sobre subconjuntos (10.5) es de nivel avanzado y es la herramienta que habilita muchos problemas con n de unos 20. Léelo antes del árbol de Fenwick si no sabes operar bits.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Representación de enteros, complemento a dos, desborde | inicial | ninguno | 10.1, pp. 95-96 |
| Operaciones y, o, xor, negación, desplazamientos; funciones de g++ | inicial | 10.1 | 10.2, pp. 96-98 |
| Conjuntos como máscaras de bits; recorrer subconjuntos | inicial | 10.2 | 10.3, pp. 98-100 |
| Optimizar con bits (distancia de Hamming, subcuadrículas) | avanzado | 10.3 | 10.4, pp. 100-102 |
| DP sobre subconjuntos: selección óptima, de permutaciones a subconjuntos, suma sobre subconjuntos | avanzado | cap. 7, 10.3 | 10.5, pp. 102-106 |

## Señales de reconocimiento
- Si n es del orden de 20 y el estado es un conjunto de elementos → máscara de bits (p. 98).
- Si un problema itera sobre n! permutaciones con n cercano a 20 → DP sobre subconjuntos, 2^n es mucho menor (p. 103).
- Si ves un cálculo sobre grandes matrices de 0 y 1 con muchas comparaciones → bits para procesar varias columnas a la vez (p. 101).
- Si hay que contar cuántos bits en uno tiene un número → función de g++ para contar (p. 97).
- Si necesitas sumas sobre todos los subconjuntos de cada conjunto → el truco de DP sobre subconjuntos en O(2^n n) (p. 105).
- Si el problema pide revisar si un número es potencia de dos o su paridad → hay fórmulas con bits (p. 97).

## Consejos del autor
- Los conjuntos como máscaras usan un bit por elemento, y las operaciones de conjuntos se vuelven operaciones bit a bit (p. 98).
- Las optimizaciones con bits no cambian la complejidad pero pueden acelerar mucho el tiempo real: en el ejemplo, unas 30 veces para Hamming (p. 101).
- En el ejemplo de subcuadrículas, el tiempo bajó de 29,6 a 1,7 segundos al agrupar en bloques de 64 bits (p. 102).
- Con DP sobre subconjuntos, recorre los subconjuntos en orden creciente para que los subconjuntos más pequeños se calculen primero (p. 105).
- Hay una forma de calcular las sumas reutilizando un solo arreglo (p. 106).

## Trampas y errores típicos
- Un int con signo desborda al pasar de 2^31-1 y da un valor negativo (p. 96).
- Un número negativo con signo y uno sin signo del mismo ancho están conectados: -x equivale a 2^n - x (p. 96).
- Las funciones de contar bits de g++ vienen en versión int y en versión long long con sufijo; usar la equivocada trunca (p. 98).
- Con n de unos 20, 2^n cabe; con n de 30 o más, ya no (p. 103) **(adaptación)**.
