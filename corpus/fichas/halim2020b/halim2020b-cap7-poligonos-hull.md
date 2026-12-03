---
clave: halim2020b-cap7-poligonos-hull
libro: Halim, Halim & Effendy (2020). Competitive Programming 4, Libro 2
capitulo: 7 (Computational) Geometry (7.3 Algorithms on Polygon, 7.4 3D Geometry, 7.6 Notas)
paginas: 384-400
tipo: libro-ficha
nivel: avanzado
temas: [Geometría, Polígonos, Cápsula Convexa, Geometría Computacional]
ver_tambien: [halim2020b-cap7-objetos-estrategia, halim2020b-cap9-geometria-ia-clasicos, halim2020b-cap8-descomposicion]
referencia: Halim, S., Halim, F. y Effendy, S. (2020). Competitive Programming 4: The Lower Bound of Programming Contests in the 2020s, Book 2. Edición de los autores (Lulu). https://cpbook.net
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Steven Halim, Felix Halim y Suhendry Effendy; no se reproduce su texto.
---

# Polígonos y cápsula convexa: guía de coach

## Para quién y cuándo
Para quien ya tiene la biblioteca de puntos y rectas y quiere las rutinas de polígonos que, según el autor, distinguen a un buen equipo de uno promedio. Es el material de geometría con más retorno para un regional.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Representación, perímetro y área | inicial | puntos, vectores | 7.3.1-7.3.3, pp. 384-385 |
| Revisar si un polígono es convexo | avanzado | producto cruz | 7.3.4, p. 386 |
| Punto dentro de un polígono | avanzado | convexo/cóncavo | 7.3.5, pp. 387-388 |
| Cortar un polígono con una recta | avanzado | intersección de rectas | 7.3.6, pp. 388-389 |
| Cápsula convexa (Andrew's Monotone Chain) | avanzado | ordenar puntos, producto cruz | 7.3.7, pp. 390-395 |
| Geometría 3D | experto | 7.2 y 7.3 | 7.4, pp. 396-397 |

## Señales de reconocimiento
- Si piden el área de un polígono a partir de sus vértices → hay una rutina corta y estándar (p. 385).
- Si hay que saber si un polígono es convexo o cóncavo, o si un punto cae dentro → rutinas de 7.3.4 y 7.3.5; ojo con el caso en que el punto es un vértice (p. 388).
- Si hay que dividir un polígono con una recta → 7.3.6 (p. 388).
- Si pregunta por el menor polígono convexo que encierra un conjunto de puntos, o por el contorno exterior → cápsula convexa (p. 390).
- Si el problema es en 3D → el autor dice que es raro y que las fórmulas se usan poco (p. 396).

## Consejos del autor
- Prepara estas rutinas antes del concurso: son "bibliotecas preescritas" que diferencian a los equipos buenos de los promedio (p. 366).
- Prueba con casos degenerados: pocos puntos, puntos colineales, cápsula igual al propio conjunto (p. 365).
- El autor usa Andrew's Monotone Chain como cápsula convexa por defecto en el libro (p. 367).
- Los problemas 3D son poco frecuentes por la "maldición de la dimensionalidad", según el autor (p. 366).
- Las fórmulas 3D se usan poco comparadas con las de 2D (p. 396).
- Para ICPC, una persona debe dominar fórmulas básicas y técnicas avanzadas, y practicar código robusto; el libro cita referencias adicionales (p. 400).
- Temas aún sin cubrir: intersección de otros objetos, par más lejano y calibres rotatorios (p. 400).

## Trampas y errores típicos
- El caso en que el punto de consulta es un vértice del polígono es un caso borde señalado (p. 388).
- Una cápsula de pocos puntos puede degenerar a un punto o a una recta (p. 365).

## Problemas recomendados
- Kattis convexpolygonarea
- UVa 11265 - The Sultan's Problem
- UVa 10078 - The Art Gallery (convexidad)
- Kattis beavergnaw (3D: volúmenes)
- UVa 11227 - The Silver Bullet (colinealidad; ver 8.7)
