---
clave: laaksonen2020-cap17
libro: Laaksonen (2020). Competitive Programmer's Handbook
capitulo: 17 Strong connectivity
paginas: 157-162
tipo: libro-ficha
nivel: avanzado
temas: [Grafos Dirigidos, Componentes Fuertemente Conexas, 2-SAT]
ver_tambien: [laaksonen2020-cap16, laaksonen2020-cap11-12, laaksonen2020-cap20]
referencia: Laaksonen, A. Competitive Programmer's Handbook (versión consultada: borrador del 3 de julio de 2018). https://cses.fi/book/book.pdf
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Antti Laaksonen; no se reproduce su texto.
---

# Conectividad fuerte y 2-SAT: guía de coach

## Para quién y cuándo
Para quien ya domina DFS y los grafos dirigidos acíclicos (cap. 16). Es un tema de nivel avanzado que aparece menos que caminos mínimos pero con problemas muy reconocibles. Ve al 2-SAT solo si ya entiendes las componentes.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Conectividad fuerte y grafo de componentes | avanzado | cap. 16 | p. 157 |
| Algoritmo de Kosaraju | avanzado | DFS, cap. 12 | 17.1, pp. 158-160 |
| Problema 2-SAT | avanzado | 17.1 | 17.2, pp. 160-162 |

## Señales de reconocimiento
- Si en un grafo dirigido hay que saber si desde cualquier nodo se llega a cualquier otro → fuertemente conexo (p. 157).
- Si hay ciclos y quieres tratar cada ciclo como un solo bloque → colapsa las componentes en un grafo acíclico (p. 157).
- Si, después de colapsar, el problema se vuelve una DP o un orden topológico sobre un grafo acíclico → aplica lo del cap. 16 (p. 157).
- Si hay variables lógicas y cada condición mezcla solo dos variables ("o") → 2-SAT (p. 160).
- Si las condiciones tienen tres variables por cláusula → 3-SAT, que es NP-difícil y no hay algoritmo eficiente conocido (p. 162).
- Si un problema de decisión tiene pares de opciones incompatibles ("si elijo esto, no puedo aquello") → plantéalo como 2-SAT **(adaptación)**.

## Consejos del autor
- Las componentes fuertemente conexas dividen el grafo en las partes más grandes posibles y forman un grafo acíclico que muestra su estructura profunda (p. 157).
- Kosaraju es un método eficiente (lineal) y usa dos pasadas de DFS (p. 158).
- La relación entre conectividad fuerte y 2-SAT es la razón de que ambos temas compartan capítulo (p. 160).
- El capítulo no trae consejos de entrenamiento más allá de la teoría.

## Trampas y errores típicos
- No confundir conexo con fuertemente conexo: en un dirigido, estar conectado no garantiza poder ir de uno a otro (p. 157).
- Si pasas de dos a tres variables por cláusula, el problema cambia de clase y ya no se resuelve con este capítulo (p. 162).
