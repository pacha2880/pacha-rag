---
clave: laaksonen2020-cap2
libro: Laaksonen (2020). Competitive Programmer's Handbook
capitulo: 2 Time complexity
paginas: 17-24
tipo: libro-ficha
nivel: inicial
temas: [Complejidad, Estrategia, Estimación de Tiempo]
ver_tambien: [laaksonen2020-cap3, laaksonen2020-cap9, "Halim, Halim & Effendy (2020), Libro 1, 1.3.3, pp. 10-14"]
referencia: Laaksonen, A. Competitive Programmer's Handbook (versión consultada: borrador del 3 de julio de 2018). https://cses.fi/book/book.pdf
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Antti Laaksonen; no se reproduce su texto.
---

# Complejidad temporal: guía de coach

## Para quién y cuándo
Léelo en la primera semana de entrenamiento, antes que cualquier algoritmo. Todo el resto del libro usa esta notación para decidir qué sirve. Si ya estimas tiempos de cabeza, basta repasar la tabla de la p. 21.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Reglas de cálculo: bucles, fases, varias variables, recursión | inicial | programar | 2.1, pp. 17-19 |
| Clases de complejidad comunes y qué indican | inicial | 2.1 | 2.2, p. 20 |
| Estimar si pasa con el tamaño de la entrada | inicial | 2.2 | 2.3, p. 21 |
| Ejemplo: suma máxima de subarreglo en tres versiones | inicial | 2.1 | 2.4, pp. 21-24 |

## Señales de reconocimiento
- Si n llega a unos 10, la solución puede ser factorial; hasta unos 20, exponencial; hasta unos 500, cúbica; hasta unos 5000, cuadrática (tabla de la p. 21).
- Si n es de 10^6 o más → busca algo lineal o n log n (p. 21).
- Si n es enorme → se espera constante o logarítmica, normalmente una fórmula directa (p. 21).
- Si ves n log n en el análisis → suele haber ordenamiento o una estructura con operaciones logarítmicas (p. 20).
- Si ves 2^n → recorrido de subconjuntos; si ves n! → recorrido de permutaciones (p. 20).
- Si el enunciado tiene un subarreglo contiguo de suma máxima → piensa en una pasada lineal (p. 23).

## Consejos del autor
- Una computadora actual hace unos cientos de millones de operaciones por segundo; úsalo como punto de partida (p. 21).
- Calcula la complejidad antes de implementar, para descartar enfoques lentos sin escribir código (p. 21).
- Dado el tamaño de entrada, intenta adivinar la complejidad esperada; así descartas ideas desde el principio (p. 21).
- La complejidad oculta las constantes: un algoritmo lineal puede hacer n/2 o 5n operaciones, y eso cambia el tiempo real (p. 21).
- Es normal que un problema tenga una solución ingenua y una mejor; el reto de competencia es encontrar la rápida (p. 17).
- Si el algoritmo es demasiado lento, el libro avisa que se obtienen puntos parciales o ninguno (p. 17).
- Un algoritmo polinomial se considera en la práctica eficiente. Para los problemas NP-difíciles no se conoce uno, y el libro remite a un texto clásico (p. 20).

## Trampas y errores típicos
- En el ejemplo de la p. 23, un algoritmo cuadrático con n = 10^5 tardó 5,3 segundos, y uno cúbico ya fallaba con n = 10^4: una complejidad "razonable" en papel puede no pasar.
- Un subarreglo vacío se permite en el ejemplo, así que la respuesta mínima es 0 (p. 22). Verifica si tu enunciado lo permite **(adaptación)**.
