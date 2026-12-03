---
clave: laaksonen2020-cap6
libro: Laaksonen (2020). Competitive Programmer's Handbook
capitulo: 6 Greedy algorithms
paginas: 57-64
tipo: libro-ficha
nivel: mixto
temas: [Greedy, Estrategia, Ordenamiento]
ver_tambien: [laaksonen2020-cap7, laaksonen2020-cap3, laaksonen2020-cap15]
referencia: Laaksonen, A. Competitive Programmer's Handbook (versión consultada: borrador del 3 de julio de 2018). https://cses.fi/book/book.pdf
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Antti Laaksonen; no se reproduce su texto.
---

# Algoritmos greedy: guía de coach

## Para quién y cuándo
Para quien ya domina búsqueda completa y ordenamiento. Es el primer capítulo donde la dificultad no es programar sino convencerse de que la idea es correcta. Conviene leerlo antes de DP, porque el problema de las monedas se retoma allí. La codificación de Huffman (6.5) es opcional y de nivel avanzado.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Monedas: cuándo greedy sirve y cuándo no | inicial | cap. 5 | 6.1, pp. 57-58 |
| Planificar eventos: elegir el que termina antes | inicial | ordenar | 6.2, pp. 58-60 |
| Tareas con plazos: ordenar por duración | inicial | 6.2 | 6.3, pp. 60-61 |
| Minimizar sumas: mediana y promedio | avanzado | 6.3 | 6.4, pp. 61-62 |
| Compresión de datos y Huffman | avanzado | cola de prioridad | 6.5, pp. 62-64 |

## Señales de reconocimiento
- Si hay que elegir el máximo número de eventos o intervalos compatibles → elige siempre el que termina primero (p. 59).
- Si pide un orden de tareas que optimice una suma y la respuesta no parece depender de los plazos → ordena por duración (p. 60).
- Si hay que escoger un punto que minimice la suma de distancias absolutas a los datos → la mediana (p. 61).
- Si minimiza la suma de cuadrados de diferencias → el promedio (p. 62).
- Si las monedas son las del euro o parecidas → el greedy sirve; con valores arbitrarios, no (pp. 57-58).
- Si necesitas un código binario de longitud variable óptimo para una cadena → Huffman (p. 63).

## Consejos del autor
- La dificultad de greedy está en encontrar una estrategia que sea siempre óptima; a menudo es difícil argumentar que funciona (p. 57).
- Una idea greedy puede refutarse con un solo contraejemplo; el libro muestra {1, 3, 4} con suma 6 (p. 58).
- En planificación, el autor prueba tres estrategias intuitivas (eventos cortos, los que empiezan antes, los que terminan antes) y solo la última es correcta (pp. 58-59).
- Un argumento típico de correctitud: si ya tienes una solución que no sigue la elección greedy, intercambia y muestra que no empeora (pp. 59-61).
- Al elegir una estrategia greedy, no te fíes de que el ejemplo del enunciado funcione: prueba primero con casos pequeños que puedan romperla **(adaptación)**.
- Cuando greedy falla en monedas generales, el libro remite a DP (p. 58).
- El código de Huffman no debe tener palabras que sean prefijo de otras (p. 62).

## Trampas y errores típicos
- Elegir por "el más corto" o "el que empieza primero" parece natural y falla; no confíes en la intuición sin contraejemplo (p. 59).
- Con un número par de datos, la mediana no es única y todos los valores entre las dos centrales son óptimos (p. 61).
- El capítulo no da una receta general para demostrar un greedy; en cada problema hay que argumentarlo (p. 57).
