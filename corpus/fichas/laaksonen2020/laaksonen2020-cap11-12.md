---
clave: laaksonen2020-cap11-12
libro: Laaksonen (2020). Competitive Programmer's Handbook
capitulo: 11 Basics of graphs + 12 Graph traversal (fusionados: el cap. 11 es solo terminología y representación)
paginas: 109-122
tipo: libro-ficha
nivel: inicial
temas: [Grafos, DFS, BFS, Recorridos]
ver_tambien: [laaksonen2020-cap13, laaksonen2020-cap14, laaksonen2020-cap16, laaksonen2020-cap17]
referencia: Laaksonen, A. Competitive Programmer's Handbook (versión consultada: borrador del 3 de julio de 2018). https://cses.fi/book/book.pdf
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Antti Laaksonen; no se reproduce su texto.
---

# Fundamentos de grafos y recorridos: guía de coach

## Para quién y cuándo
Entrada obligatoria al bloque de grafos. Léelo cuando ya manejes arreglos, vectores y recursión; no hace falta nada más. Son los recorridos que se usan en la mitad de los problemas de grafos, así que conviene tenerlos casi de memoria.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Vocabulario: camino, ciclo, conexo, componentes, árbol, dirigido, ponderado, grado, coloreado, bipartito | inicial | ninguno | 11.1, pp. 109-113 |
| Representar un grafo: listas de adyacencia, matriz, lista de aristas | inicial | vectores de C++ | 11.2, pp. 113-116 |
| Búsqueda en profundidad (DFS) | inicial | recursión | 12.1, pp. 117-119 |
| Búsqueda en amplitud (BFS), distancias | inicial | cola | 12.2, pp. 119-121 |
| Aplicaciones: conexidad, ciclos, bipartito | inicial | 12.1-12.2 | 12.3, pp. 121-122 |

## Señales de reconocimiento
- Si el enunciado habla de ciudades y caminos, redes o relaciones entre objetos → modela como grafo; el libro avisa que a veces el grafo está escondido (p. 109).
- Si hay que visitar todo lo alcanzable desde un nodo → DFS o BFS, ambos O(n + m) (pp. 117-121).
- Si piden la distancia mínima en número de aristas → BFS (p. 119).
- Si piden verificar si un grafo está conectado o contar componentes → recorrido desde cada nodo sin visitar (p. 121).
- Si hay que decidir si se puede repartir en dos grupos sin conflictos internos → bipartito, con colores alternos (p. 122).
- Si hay que detectar un ciclo en un grafo no dirigido → un vecino ya visitado que no es el padre, o contar aristas contra nodos por componente (p. 121).

## Consejos del autor
- Las listas de adyacencia son la representación más popular y casi todos los algoritmos se implementan bien con ellas (p. 113).
- La matriz de adyacencia solo es posible si n^2 cabe en memoria (p. 115).
- La lista de aristas sirve cuando el algoritmo recorre todas las aristas y no necesita preguntar por las de un nodo (p. 116).
- Aunque DFS y BFS valen casi siempre para las aplicaciones, en la práctica DFS es mejor opción porque es más fácil de implementar (p. 121).
- Para un grafo no dirigido, cada arista se guarda en ambos sentidos (p. 114).
- El libro supone, salvo que se diga otra cosa, que el grafo es simple: sin lazos ni aristas repetidas (p. 112).

## Trampas y errores típicos
- Un grafo bipartito no tiene ciclos de longitud impar; el chequeo por colores lo encuentra (p. 112, 122).
- Colorear con tres o más colores es difícil en general: ni siquiera con 3 colores se conoce algoritmo eficiente (p. 122).
- En BFS, marca el nodo como visitado al encolarlo, no al sacarlo, para no repetirlo **(adaptación)**.
- En DFS con recursión, un grafo con un camino muy largo puede desbordar la pila **(adaptación)**.
