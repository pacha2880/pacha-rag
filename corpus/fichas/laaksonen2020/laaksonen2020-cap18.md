---
clave: laaksonen2020-cap18
libro: Laaksonen (2020). Competitive Programmer's Handbook
capitulo: 18 Tree queries
paginas: 163-172
tipo: libro-ficha
nivel: avanzado
temas: [Árboles, LCA, Consultas de Rango, Algoritmos Offline]
ver_tambien: [laaksonen2020-cap14, laaksonen2020-cap9, laaksonen2020-cap16, laaksonen2020-cap15]
referencia: Laaksonen, A. Competitive Programmer's Handbook (versión consultada: borrador del 3 de julio de 2018). https://cses.fi/book/book.pdf
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Antti Laaksonen; no se reproduce su texto.
---

# Consultas sobre árboles: guía de coach

## Para quién y cuándo
Para quien ya conoce árboles con DFS (cap. 14), árboles de Fenwick o de segmentos (cap. 9) y saltos en grafos de sucesores (cap. 16). El ancestro común más bajo (LCA) es el tema típico que separa al equipo que resuelve 3 o 4 problemas del que resuelve 6 o más. Reserva dos o tres sesiones.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| El k-ésimo ancestro con preproceso | avanzado | cap. 16.3 | 18.1, pp. 163-164 |
| Subárboles y caminos con arreglo de recorrido y estructuras de rango | avanzado | cap. 9, cap. 14 | 18.2, pp. 164-167 |
| Ancestro común más bajo (LCA) con dos métodos; distancia entre nodos | avanzado | 18.1, 18.2 | 18.3, pp. 167-170 |
| Algoritmos offline: unir hijos pequeños en grandes, union-find | experto | cap. 15.2 | 18.4, pp. 170-172 |

## Señales de reconocimiento
- Si preguntan por el k-ésimo ancestro de un nodo y k es grande → saltos con potencias de dos, O(log k) tras preprocesar (p. 163).
- Si piden la suma de valores en el subárbol de un nodo, con actualizaciones → convierte el árbol en un arreglo por recorrido y usa Fenwick o segmentos (p. 164).
- Si piden la suma de valores en un camino de la raíz a un nodo → el mismo arreglo de recorrido (p. 165).
- Si hay que hallar el ancestro común más bajo de dos nodos, o la distancia entre ellos → LCA y la fórmula con profundidades (p. 167, 170).
- Si las consultas se pueden responder en cualquier orden, sin que el programa tenga que contestar al instante → algoritmos offline (p. 170).
- Si un valor se copia entre estructuras pequeñas y grandes → unir siempre la pequeña en la grande mantiene el costo bajo (p. 171).

## Consejos del autor
- Mover k pasos hacia arriba cuesta O(k), que puede ser n; el preproceso reduce a O(log k) (p. 163).
- El LCA tiene dos métodos: con ancestros y con el arreglo de recorrido y una consulta de mínimo; este último responde en O(1) tras un preproceso de n log n (pp. 167-170).
- La distancia entre dos nodos se obtiene del LCA y de las profundidades (p. 170).
- Antes de calcular nada, enraíza el árbol arbitrariamente (p. 164).
- Con algoritmos offline se mueve el trabajo al preproceso, y las consultas se resuelven al recorrer el árbol una sola vez (p. 170).

## Trampas y errores típicos
- Con una cadena de n nodos, el movimiento paso a paso es lento (p. 163).
- En el arreglo de recorrido para el LCA, un nodo con k hijos aparece k + 1 veces, no solo en su primera visita (p. 168); si lo copias del recorrido de subárboles, falla.
- Si el cálculo se hace sin unir pequeño en grande, el costo puede subir; el libro asegura que cada valor se copia solo O(log n) veces con la regla (p. 171).
