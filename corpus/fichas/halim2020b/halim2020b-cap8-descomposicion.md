---
clave: halim2020b-cap8-descomposicion
libro: Halim, Halim & Effendy (2020). Competitive Programming 4, Libro 2
capitulo: 8 More Advanced Topics (8.7 Problem Decomposition, 8.9 Notas)
paginas: 465-480
tipo: libro-ficha
nivel: experto
temas: [Estrategia, Descomposición, Búsqueda Binaria, Estructuras de Datos, Grafos]
ver_tambien: [halim2020b-cap8-np-dificiles, halim2020b-cap7-poligonos-hull, halim2020b-cap5-teoria-numeros]
referencia: Halim, S., Halim, F. y Effendy, S. (2020). Competitive Programming 4: The Lower Bound of Programming Contests in the 2020s, Book 2. Edición de los autores (Lulu). https://cpbook.net
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Steven Halim, Felix Halim y Suhendry Effendy; no se reproduce su texto.
---

# Descomposición de problemas: guía de coach

## Para quién y cuándo
Para quien ya conoce casi todo el repertorio de algoritmos y estructuras del Libro 1 y de los capítulos 5 a 8, y falla porque no sabe combinarlos. El autor insiste en leer primero todo lo anterior: sin esas piezas, esta sección confunde.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Búsqueda binaria sobre la respuesta más otra pieza | avanzado | búsqueda binaria | 8.7.1, pp. 465-467 |
| Con estructura de datos eficiente | avanzado | estructuras | 8.7.2, p. 467 |
| Con geometría | avanzado | cap. 7 | 8.7.3, p. 468 |
| Con grafos | avanzado | grafos | 8.7.4, p. 468 |
| Con matemática | avanzado | cap. 5 | 8.7.5, p. 468 |
| Preprocesar el grafo y DP | experto | grafos, DP | 8.7.6, pp. 469-470 |
| Con suma o mínimo de rango estático | avanzado | prefijos, tabla dispersa | 8.7.7, p. 470 |
| Tres o más componentes | experto | todo lo anterior | 8.7.8, pp. 470-477 |

## Señales de reconocimiento
- Si pide "el menor X tal que se pueda" y comprobar un X exige otro algoritmo → búsqueda binaria sobre la respuesta más esa pieza; el libro lista combinaciones con greedy, conectividad de grafos y caminos mínimos (p. 465).
- Si el problema mezcla puntos, rectas o polígonos con grafos o búsqueda → geometría como un componente de otro algoritmo (p. 468).
- Si hay que contar combinaciones dentro de un problema mayor → la combinatoria es un subproblema (p. 301).
- Si hay que preprocesar un grafo y luego hacer DP encima → combinación de 8.7.6 (p. 469).
- Si el problema tiene tres partes (factores primos, acumulados y binaria sobre la respuesta, como en el ejemplo del factorial) → combinación rara, pero existe (p. 470).
- Si no ves el algoritmo, intenta separar el enunciado en componentes que sí conoces (adaptación).

## Consejos del autor
- Los problemas difíciles combinan dos o más algoritmos o estructuras; hay que descomponerlos y resolver cada componente por separado (p. 465).
- Para descomponer necesitas conocer bien cada componente individual (p. 465).
- Las combinaciones listadas salen de la experiencia del autor con unos 3458 problemas de UVa y Kattis (p. 465).
- Es muy raro tener más de tres componentes en un solo problema (p. 470).
- No memorices soluciones: entiende las ideas clave que sirven en otros problemas (p. 401).
- Esta sección tiene la mayoría de los ejercicios del capítulo (224 de 495), así que es donde más práctica ofrece (p. 480).
- Dominar el capítulo 8 y los temas raros del 9 es importante para quien aspire a rendir muy bien (p. 480).

## Trampas y errores típicos
- Abordar esta sección sin haber leído antes los capítulos previos la vuelve confusa (p. 465).
- Resolver un componente aislado sin ver que la prueba de factibilidad de la binaria es en sí otro algoritmo (adaptación).

## Problemas recomendados
- UVa 00714 - Copying Books (binaria y greedy)
- Kattis wifi / UVa 11516 - WiFi
- Kattis undetected (geometría y UFDS)
- Kattis humancannonball (grafo de tiempos de viaje)
- UVa 10937 - Blackbeard the Pirate (BFS y caminos mínimos)
- UVa 10533 - Digit Primes (criba y prefijos)
- Kattis artwork (componentes y UFDS)
- UVa 10856 - Recover Factorial (tres componentes)
