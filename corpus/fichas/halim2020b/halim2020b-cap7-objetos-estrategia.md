---
clave: halim2020b-cap7-objetos-estrategia
libro: Halim, Halim & Effendy (2020). Competitive Programming 4, Libro 2
capitulo: 7 (Computational) Geometry (7.1 Overview, 7.2 Basic Geometry Objects with Libraries)
paginas: 365-383
tipo: libro-ficha
nivel: avanzado
temas: [Geometría, Geometría Computacional, Precisión, Estrategia]
ver_tambien: [halim2020b-cap7-poligonos-hull, halim2020b-cap8-descomposicion]
referencia: Halim, S., Halim, F. y Effendy, S. (2020). Competitive Programming 4: The Lower Bound of Programming Contests in the 2020s, Book 2. Edición de los autores (Lulu). https://cpbook.net
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Steven Halim, Felix Halim y Suhendry Effendy; no se reproduce su texto.
---

# Geometría: estrategia y objetos básicos, guía de coach

## Para quién y cuándo
Para todo equipo ICPC, pero sobre todo para quien nunca ha preparado una biblioteca de geometría. Léelo antes de un regional, y empieza por la sección 7.1, que es la más valiosa del capítulo en lo estratégico. Hace falta saber trigonometría básica y manejar `double`.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Por qué la geometría se evita y cómo prepararse | inicial | ninguno | 7.1, pp. 365-367 |
| Precisión con coma flotante: EPS y buenas prácticas | avanzado | tipos numéricos | 7.1, pp. 366-367 |
| Puntos: estructura, orden, rotación | inicial | geometría plana | 7.2.1, pp. 368-370 |
| Rectas: representaciones, distancia, intersección | avanzado | álgebra | 7.2.2, pp. 371-375 |
| Círculos | avanzado | 7.2.1 | 7.2.3, pp. 376-377 |
| Triángulos | inicial | fórmulas básicas | 7.2.4, pp. 378-380 |
| Cuadriláteros | inicial | fórmulas básicas | 7.2.5, pp. 381-383 |

## Señales de reconocimiento
- Casi todos los sets ICPC traen al menos un problema de geometría; si aparece uno, decide con calma si vale la pena frente a otros tipos (p. 365).
- Si el enunciado usa coordenadas enteras y pide algo de orientación o área → trabaja con enteros, no con `double` (p. 366).
- Si hay rectas verticales, puntos colineales o polígonos degenerados → son los casos borde que el autor señala como trampa habitual (p. 365).
- Si aparece un cuadrilátero, triángulo o círculo → revisa primero las fórmulas de 7.2, que se usan como referencia rápida (p. 367).
- Si el problema mezcla geometría con grafos, búsqueda binaria o estructuras → mira 8.7 (adaptación).

## Consejos del autor
- Los problemas de geometría casi no se atacan al inicio del concurso, porque tienen menor probabilidad de AC y son largos y tediosos (p. 365).
- Un motivo menos respetable de que se eviten: la falta de preparación, como olvidar fórmulas o no tener una biblioteca ya probada (p. 366).
- Los mejores equipos de ICPC llenan buena parte de su material impreso con fórmulas y funciones de geometría (p. 366).
- Prueba tu solución con muchos casos borde antes de enviarla (p. 365).
- Evita las operaciones de coma flotante, como divisiones y raíces, siempre que se pueda; usa enteros (p. 366).
- Para comparar reales: use un EPS pequeño (como 1e-9) en vez de `==`; usa `double` por defecto; retrasa las operaciones flotantes lo más posible y redúcelas, p. ej. a/(b*c) mejor que a/b/c (p. 367).
- Dedica a una persona del equipo a estudiar geometría a fondo, incluyendo cómo escribir código robusto con casos degenerados (p. 400).

## Trampas y errores típicos
- El error de precisión puede dar WA aun con un algoritmo correcto (p. 365).
- Un orden de puntos con EPS = 1e-9 tampoco es del todo preciso; el libro muestra un contraejemplo (p. 369).
- Las rotaciones antihoraria y horaria no son lo mismo; revisa cuál se pide (p. 370).

## Problemas recomendados
- UVa 00587 - There's Treasure Everywhere!
- Kattis unlockpattern
- Kattis estimatingtheareaofacircle
- Kattis egypt (terna pitagórica)
- UVa 00438 - The Circumference of the Circle
- Kattis cetvrta (rectángulo a partir de tres vértices)
