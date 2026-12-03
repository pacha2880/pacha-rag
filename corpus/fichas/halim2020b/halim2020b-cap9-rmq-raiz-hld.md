---
clave: halim2020b-cap9-rmq-raiz-hld
libro: Halim, Halim & Effendy (2020). Competitive Programming 4, Libro 2
capitulo: 9 Rare Topics (9.1 Overview; 9.2 Sliding Window, 9.3 Sparse Table, 9.4 Square Root Decomposition, 9.5 Heavy-Light Decomposition, 9.8 LCA, 9.9 Tree Isomorphism)
paginas: 481-495, 499-504
tipo: libro-ficha
nivel: experto
temas: [Estructuras de Datos, Árboles, Consultas de Rango, Estrategia]
ver_tambien: [halim2020b-cap6-sufijos, halim2020b-cap8-descomposicion, halim2020b-cap9-geometria-ia-clasicos]
referencia: Halim, S., Halim, F. y Effendy, S. (2020). Competitive Programming 4: The Lower Bound of Programming Contests in the 2020s, Book 2. Edición de los autores (Lulu). https://cpbook.net
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Steven Halim, Felix Halim y Suhendry Effendy; no se reproduce su texto.
---

# Temas raros de estructuras y árboles: guía de coach

## Para quién y cuándo
Para equipos que ya dominan árbol de segmentos y recorridos de árboles y quieren ir más allá. El autor avisa que el capítulo 9 completo es "poco costo-eficiente": saltarlo no daña la preparación ICPC, pero quien conoce un tema raro cuando aparece lleva ventaja. Los de IOI pueden dejarlo para la universidad, aunque conviene hojearlo.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Cómo leer el capítulo 9 y tabla de temas | inicial | ninguno | 9.1, pp. 481-482 |
| Ventana deslizante (varias variantes) | avanzado | arreglos, dos punteros | 9.2, pp. 483-484 |
| Tabla dispersa (sparse table) para RMQ estático | experto | DP, RMQ | 9.3, pp. 485-487 |
| Descomposición en raíz cuadrada | experto | arreglos, consultas | 9.4, pp. 488-492 |
| Descomposición pesado-ligero (HLD) | experto | árboles, árbol de segmentos | 9.5, pp. 493-495 |
| Ancestro común más bajo (LCA) | avanzado | árboles, tabla dispersa | 9.8, pp. 499-500 |
| Isomorfismo de árboles | experto | árboles enraizados | 9.9, pp. 501-504 |

## Señales de reconocimiento
- Si hay que recorrer un arreglo con una subventana (menor ventana con suma mínima, máximo de ventanas de tamaño K) → ventana deslizante en lugar de O(n²) (p. 483).
- Si las consultas de mínimo en rango nunca cambian el arreglo → tabla dispersa: O(n log n) de preparación y O(1) por consulta (p. 485).
- Si el árbol de segmentos es excesivo y las operaciones admiten dividir en bloques → raíz cuadrada (p. 488).
- Si hay consultas sobre caminos en un árbol → HLD las reduce a pocos caminos, junto con un árbol de segmentos; cualquier consulta toca O(log N) caminos (p. 493).
- Si piden el ancestro común o la distancia entre dos nodos → LCA; la versión ingenua cuesta O(n) por consulta (p. 499).
- Si hay que comparar la forma de dos árboles sin importar las etiquetas → isomorfismo de árboles, que el autor dice que sí es polinomial, al contrario que en grafos generales (p. 501).

## Consejos del autor
- El capítulo es breve a propósito: unas pocas páginas por tema, casi sin código, porque quien dominó los capítulos 1 a 8 sabe traducir la idea (p. 481).
- Ningún tema del capítulo tiene más de 20 ejercicios de UVa y Kattis; es una señal de lo raros que son (p. 481).
- Algunos de estos problemas ya tienen solución alternativa con técnicas de capítulos anteriores (p. 481).
- La raíz cuadrada "no aparece con frecuencia", pero conviene reconocer los problemas de estructuras que se le prestan (p. 492).
- Los buenos competidores pueden derivar la solución en el concurso, pero más lento que quien ya la conoce (p. 481).
- La tabla dispersa sirve también para LCP de sufijos y para LCA (p. 485).

## Trampas y errores típicos
- Un enfoque erróneo señalado para isomorfismo de árboles es comparar solo la secuencia de grados (p. 501).
- Descomponer un árbol cortando aristas al azar no sirve: algunas consultas tocarían O(N) caminos (p. 493).

## Problemas recomendados
- UVa 01121 - Subsequence (ventana deslizante)
- UVa 11536 - Smallest Sub-Array
- Kattis modulodatastructures (raíz cuadrada)
- LA 5061 - Lightning Energy Report (HLD y árbol de segmentos)
- UVa 10938 - Flea Circus (LCA básico)
- UVa 12238 - Ants Colony
- LA 2577 - Rooted Trees Isomorphism
