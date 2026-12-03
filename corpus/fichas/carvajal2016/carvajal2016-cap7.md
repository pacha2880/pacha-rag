---
clave: carvajal2016-cap7
libro: Carvajal Yucra et al. (2016). Introducción en C++ a la Programación Competitiva (Capítulo Estudiantil ACM-ICPC UMSA, Bolivia)
capitulo: 7 Estructura de datos ++
paginas: 101-114
tipo: libro-ficha
nivel: mixto
temas: [Estructuras de datos, Árboles, Union-Find, Árbol de segmentos, Consultas de rango]
ver_tambien: [carvajal2016-cap3, carvajal2016-cap9]
referencia: Carvajal Yucra, O. G., Castillo Gúzman, R. J., Charca Flores, D. A., Espinoza Argollo, B. F., Gonzales Velasquez, B. H., Mazuelos Rabaza, G. A., Rengel Sempértegui, A. P. y Troche Venegas, R. (2016). Introducción en C++ a la Programación Competitiva. Capítulo Estudiantil ACM-ICPC UMSA, La Paz, Bolivia. Licencia CC BY-NC-SA
derechos: Resumen y guía de lectura propios, con palabras propias y números de página para ir al original. La obra original es de sus autores y tiene licencia CC BY-NC-SA; este resumen se comparte con la misma licencia (CC BY-NC-SA 4.0).
---

# Árboles, Union-Find y árbol de segmentos: guía de coach

## Para quién y cuándo
Para después de dominar el capítulo 3 y la búsqueda binaria. Union-Find es nivel inicial a medio y conviene verlo antes de MST y componentes conexas. El árbol de segmentos es la herramienta que separa a quien resuelve unos pocos problemas de quien resuelve más en un regional, así que léelo con calma y varias veces.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Árboles, binarios y multirrama, terminología | inicial | recursión | 7.2, pp. 101-104 |
| Árboles de búsqueda y auto-balanceables | inicial | árboles | 7.2.1, pp. 102-104 |
| Union-Find (Find y Union) | avanzado | árboles, vectores | 7.3, pp. 104-107 |
| Sumas acumuladas como paso previo | inicial | arreglos | 7.4.1, pp. 107-108 |
| Árbol de segmentos: construcción, actualización y consulta | avanzado | recursión, sumas acumuladas | 7.4.2-7.4.4, pp. 109-114 |

## Señales de reconocimiento
- Si el problema agrupa elementos que se van uniendo y pregunta si dos están en el mismo grupo → Union-Find (7.3).
- Si piden contar componentes conexas mientras se agregan uniones → Union-Find con un contador de conjuntos (p. 107).
- Si hay muchas consultas de suma sobre rangos y los datos no cambian → sumas acumuladas, una resta por consulta (p. 108).
- Si hay muchas consultas de rango (suma, mínimo, etc.) y además actualizaciones puntuales → árbol de segmentos (7.4).
- Si necesitas un árbol de búsqueda balanceado en C++ → conjunto o mapa de la biblioteca estándar, que ya lo traen (cap. 3). (adaptación)

## Consejos del autor
- Union-Find es clave en grafos porque Kruskal y Prim se apoyan en él o en ideas afines (p. 107).
- El libro recuerda que separar un nodo de su conjunto en Union-Find es más difícil y lo deja como desafío (p. 107).
- Lee la versión ingenua de la consulta de rango antes del árbol de segmentos: así entenderás por qué es necesario (pp. 107-108).
- Con consultas y actualizaciones frecuentes, la solución lenta puede tardar horas; el árbol de segmentos baja ese costo drásticamente (p. 108).

## Trampas y errores típicos
- Una consulta de rango puede necesitar combinar varios nodos del árbol, no uno solo (p. 111). (adaptación)
- Sin la optimización de caminos, Find puede recorrer una cadena enorme en cada consulta; el libro la ilustra con millones de nodos (p. 105).
