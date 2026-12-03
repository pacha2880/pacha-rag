---
clave: laaksonen2020-cap28
libro: Laaksonen (2020). Competitive Programmer's Handbook
capitulo: 28 Segment trees revisited
paginas: 257-264
tipo: libro-ficha
nivel: experto
temas: [Árbol de Segmentos, Estructuras de Datos, Propagación Perezosa, Consultas de Rango]
ver_tambien: [laaksonen2020-cap9, laaksonen2020-cap27, laaksonen2020-cap18]
referencia: Laaksonen, A. Competitive Programmer's Handbook (versión consultada: borrador del 3 de julio de 2018). https://cses.fi/book/book.pdf
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Antti Laaksonen; no se reproduce su texto.
---

# Árboles de segmentos, segunda parte: guía de coach

## Para quién y cuándo
Solo después de dominar el árbol de segmentos básico del cap. 9. La propagación perezosa (lazy) es de nivel avanzado y de las más usadas en regionales; los árboles dinámicos, persistentes y bidimensionales son de nivel experto y se estudian cuando ya te vas acercando al podio.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Implementación de arriba hacia abajo, base para lo demás | avanzado | cap. 9.3 | p. 257 |
| Propagación perezosa: actualizar y consultar rangos | avanzado | 9.3 | 28.1, pp. 258-261 |
| Árboles dinámicos (esparcidos) y persistentes | experto | 28.1 | 28.2, pp. 261-263 |
| Nodos que guardan estructuras de datos | experto | 28.1 | 28.3, p. 263 |
| Árbol bidimensional | experto | 28.3 | 28.4, p. 264 |

## Señales de reconocimiento
- Si hay que actualizar un rango y consultar un rango, a la vez → propagación perezosa (p. 258).
- Si el arreglo es "esparcido" (índices enormes, pocos usados) → árbol dinámico, que reserva memoria solo para los nodos usados (p. 261).
- Si piden consultar versiones anteriores del arreglo → árbol persistente, que guarda el historial completo (p. 262).
- Si la consulta es "cuántas veces aparece x en el rango" → cada nodo guarda una estructura de datos, con costo O(log^2 n) por consulta (p. 263).
- Si las consultas son sobre rectángulos de una matriz → árbol bidimensional, O(log^2 n) por operación y O(n^2) de memoria (p. 264).
- Si el cap. 9 se queda corto porque la operación de actualización es sobre un rango → este capítulo (p. 257).

## Consejos del autor
- Para variantes avanzadas, el árbol suele implementarse de arriba hacia abajo en lugar del recorrido de abajo hacia arriba del cap. 9 (p. 257).
- En un árbol perezoso, cada nodo guarda dos tipos de información: su valor y una actualización pendiente que aún no se propagó a los hijos (p. 258).
- Cuando dos actualizaciones perezosas coinciden en un nodo, hay que saber combinarlas; con sumas es fácil, con otras operaciones requiere cuidado (p. 260).
- La perezosa se puede generalizar a actualizaciones más complejas que la suma (p. 261).
- Cada operación sobre un árbol persistente agrega solo O(log n) nodos (p. 262).

## Trampas y errores típicos
- Olvidar propagar la actualización pendiente antes de bajar a los hijos da respuestas erróneas (p. 259).
- Las estructuras en los nodos multiplican la memoria: el árbol usa O(n log n) en el ejemplo (p. 263).
- El árbol bidimensional gasta O(n^2) de memoria; no sirve para matrices enormes (p. 264).
