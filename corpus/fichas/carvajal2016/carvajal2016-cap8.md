---
clave: carvajal2016-cap8
libro: Carvajal Yucra et al. (2016). Introducción en C++ a la Programación Competitiva (Capítulo Estudiantil ACM-ICPC UMSA, Bolivia)
capitulo: 8 Grafos
paginas: 115-126
tipo: libro-ficha
nivel: inicial
temas: [Grafos, BFS, DFS, Representación de grafos]
ver_tambien: [carvajal2016-cap9, carvajal2016-cap3, carvajal2016-cap7]
referencia: Carvajal Yucra, O. G., Castillo Gúzman, R. J., Charca Flores, D. A., Espinoza Argollo, B. F., Gonzales Velasquez, B. H., Mazuelos Rabaza, G. A., Rengel Sempértegui, A. P. y Troche Venegas, R. (2016). Introducción en C++ a la Programación Competitiva. Capítulo Estudiantil ACM-ICPC UMSA, La Paz, Bolivia. Licencia CC BY-NC-SA
derechos: Resumen y guía de lectura propios, con palabras propias y números de página para ir al original. La obra original es de sus autores y tiene licencia CC BY-NC-SA; este resumen se comparte con la misma licencia (CC BY-NC-SA 4.0).
---

# Grafos: representación y recorridos: guía de coach

## Para quién y cuándo
Es la puerta de entrada a grafos, un bloque que domina medio concurso. Léelo cuando ya manejes vector, cola y pila del capítulo 3. Después de este capítulo y del siguiente, ya puedes atacar casi cualquier problema de grafos de nivel inicial.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Qué es un grafo y para qué sirve; dirigido, ponderado | inicial | ninguno | 8.1, pp. 115-116 |
| Matriz de adyacencia | inicial | arreglos 2D | 8.2.1, pp. 116-118 |
| Lista de adyacencia (arreglo estático y dinámico) | inicial | vector | 8.2.2, pp. 118-120 |
| Lista de arcos | inicial | pares | 8.2.3, p. 120 |
| BFS, recorrido por niveles | inicial | cola | 8.3.1, pp. 120-122 |
| DFS, recorrido en profundidad | inicial | recursión, pila | 8.3.2, pp. 122-126 |

## Señales de reconocimiento
- Si el enunciado habla de ciudades y caminos, redes, laberintos o cualquier conjunto de objetos con relaciones entre pares → modélalo como grafo (8.1.2).
- Si los nodos son pocos y necesitas preguntar rápido si dos están conectados → matriz de adyacencia (8.2.1).
- Si los nodos son muchos y los arcos pocos → lista de adyacencia (8.2.2). (adaptación)
- Si piden alcanzar algo por el menor número de pasos y todos los arcos cuestan lo mismo → BFS, que avanza por niveles (8.3.1). (adaptación)
- Si debes explorar todas las ramas, o contar componentes o marcar lo alcanzable → DFS (8.3.2).
- Si los arcos tienen peso → mira el cap. 9 (camino más corto, árbol de expansión). (adaptación)

## Consejos del autor
- El libro presenta tres representaciones con el mismo ejemplo y su versión ponderada: elige según el problema, no por costumbre (8.2).
- Para grafos ponderados solo cambia el tipo del elemento de la lista a un par (nodo, peso); la idea es la misma (p. 119).
- Después de armar el grafo, lo que realmente importa es qué hacer con él: los dos recorridos simples son la base (p. 120).

## Trampas y errores típicos
- Una matriz de adyacencia con muchos nodos agota memoria; con n del orden de 10^5 ya no cabe. (adaptación)
- Hay que marcar los nodos visitados y reiniciar esas marcas entre casos de prueba; el libro usa memset para ello. (adaptación)
- Recorrer por niveles (BFS) y en profundidad (DFS) dan órdenes distintos; elegir el equivocado cambia la respuesta cuando importa la distancia. (adaptación)
