---
clave: laaksonen2020-cap29
libro: Laaksonen (2020). Competitive Programmer's Handbook
capitulo: 29 Geometry
paginas: 265-274
tipo: libro-ficha
nivel: avanzado
temas: [Geometría, Matemáticas, Implementación]
ver_tambien: [laaksonen2020-cap30, laaksonen2020-cap1, laaksonen2020-cap21]
referencia: Laaksonen, A. Competitive Programmer's Handbook (versión consultada: borrador del 3 de julio de 2018). https://cses.fi/book/book.pdf
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Antti Laaksonen; no se reproduce su texto.
---

# Geometría: guía de coach

## Para quién y cuándo
Para quien ya resolvió problemas de matemática y quiere empezar con geometría computacional. El libro insiste en que la dificultad es escoger un enfoque que se implemente cómodo y con pocos casos especiales. Va antes del barrido (cap. 30). Nivel avanzado.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Números complejos de C++ como puntos y vectores | avanzado | C++ | 29.1, pp. 266-268 |
| Puntos y rectas: producto cruz, orientación, intersección de segmentos | avanzado | 29.1 | 29.2, pp. 268-271 |
| Área de un polígono y teorema de Pick | avanzado | 29.2 | 29.3, pp. 271-272 |
| Distancias euclidiana y de Manhattan, rotación de coordenadas | avanzado | 29.2 | 29.4, pp. 272-274 |

## Señales de reconocimiento
- Si hay puntos o vectores y se pide área, ángulo o distancia → usa números complejos o pares de coordenadas (p. 266).
- Si hay que saber si un punto está a la izquierda o derecha de una recta → producto cruz (p. 269).
- Si hay que saber si dos segmentos se cruzan → casos con producto cruz y manejo de colineales (p. 270).
- Si piden el área de un polígono dadas sus coordenadas → fórmula con trapecios o del polígono (p. 271).
- Si los vértices tienen coordenadas enteras y piden el área o la cantidad de puntos enteros → teorema de Pick (p. 272).
- Si la distancia pedida es de Manhattan → rota las coordenadas para convertirla en distancia máxima por ejes (p. 273).

## Consejos del autor
- Piensa primero en cómo abordar el problema para que haya pocos casos especiales (p. 265).
- Dividir un polígono en triángulos puede ser una buena idea, pero hay formas mejores y más generales (p. 265).
- La clase de números complejos de C++ viene con operaciones que ahorran código en los puntos (p. 266).
- El producto cruz ayuda a decidir orientación y también da el área de un triángulo (p. 269).
- Algunos problemas se vuelven más fáciles al cambiar la distancia (de euclidiana a Manhattan), rotando los ejes (p. 273).

## Trampas y errores típicos
- Los decimales traen error de redondeo: compara con tolerancia (cap. 1, p. 8) y, si es posible, usa enteros (p. 268) **(adaptación)**.
- Los casos con puntos colineales o segmentos que se tocan en un extremo son los que suelen romper la solución (p. 270).
- El signo del área de un polígono depende del sentido del recorrido (p. 271).
