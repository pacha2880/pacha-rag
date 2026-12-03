---
clave: carvajal2016-cap10
libro: Carvajal Yucra et al. (2016). Introducción en C++ a la Programación Competitiva (Capítulo Estudiantil ACM-ICPC UMSA, Bolivia)
capitulo: 10 Programación Dinámica
paginas: 135-144
tipo: libro-ficha
nivel: inicial
temas: [Programación dinámica, Memoización, Mochila, LIS]
ver_tambien: [carvajal2016-cap4, carvajal2016-cap6]
referencia: Carvajal Yucra, O. G., Castillo Gúzman, R. J., Charca Flores, D. A., Espinoza Argollo, B. F., Gonzales Velasquez, B. H., Mazuelos Rabaza, G. A., Rengel Sempértegui, A. P. y Troche Venegas, R. (2016). Introducción en C++ a la Programación Competitiva. Capítulo Estudiantil ACM-ICPC UMSA, La Paz, Bolivia. Licencia CC BY-NC-SA
derechos: Resumen y guía de lectura propios, con palabras propias y números de página para ir al original. La obra original es de sus autores y tiene licencia CC BY-NC-SA; este resumen se comparte con la misma licencia (CC BY-NC-SA 4.0).
---

# Programación dinámica: guía de coach

## Para quién y cuándo
Es el capítulo más valioso para pasar de resolver problemas fáciles a los medios. Léelo cuando domines recursión y búsqueda completa. Los autores recomiendan leer la introducción dos veces y probar los códigos.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Qué es la programación dinámica y el principio de optimalidad | inicial | recursión | 10.1, p. 135 |
| Iteración (bottom-up) frente a recursión con memoización (top-down) | inicial | recursión | 10.1.1, p. 136 |
| Problema de los vinos: de la solución equivocada al backtrack cacheado | inicial | recursión | 10.1.2-10.1.6, pp. 136-140 |
| Subsecuencia creciente más larga | inicial | arreglos | 10.2.1, pp. 140-142 |
| Problema de la mochila | inicial | recursión | 10.2.2, pp. 142-144 |

## Señales de reconocimiento
- Si el problema pide un máximo o mínimo y tras cada decisión queda un subproblema parecido más pequeño → sospecha de DP (10.1).
- Si una solución recursiva repite los mismos parámetros muchas veces → guarda los resultados en una tabla (memoización, 10.1.6).
- Si tienes objetos con peso y valor y una capacidad limitada → mochila (10.2.2).
- Si piden la secuencia creciente más larga dentro de una lista → LIS (10.2.1).
- Si una decisión escoge entre dos extremos y no se puede reordenar (como en el problema de los vinos) → DP con estado en los extremos del rango (10.1.2).

## Consejos del autor
- La DP es muy recurrente en concursos y aprenderla da ventaja, porque pocos rivales logran resolverla (p. 135).
- La habilidad central es detectar la relación de recurrencia más los casos base; solo se gana con práctica, resolviendo muchos problemas (p. 135).
- Empieza con los problemas clásicos (LIS, mochila) para ir adquiriendo esa habilidad (p. 135).
- Piensa en la solución top-down con recursión primero, y luego cachéala; el libro lo presenta como el gran avance al aprender DP (p. 136).
- Una solución top-down y una bottom-up son más o menos equivalentes y se puede pasar de una a otra (p. 136).
- Reduce primero los parámetros de la función recursiva a los realmente necesarios antes de cachear (10.1.5, p. 139).
- Contexto: el libro reproduce, con adaptaciones, una explicación de un competidor reconocido en TopCoder y Codeforces, publicada con licencia Creative Commons.

## Trampas y errores típicos
- Al cachear, marca la tabla con un valor que signifique "no calculado" (el libro usa -1) y reiníciala con memset entre casos (p. 143).
- Si un estado puede dejar capacidad negativa, devuelve un valor muy negativo que lo descarte (p. 143).
- No saltes a la versión iterativa sin entender el planteamiento recursivo: el código bottom-up es más corto pero más difícil de deducir (p. 136).

## Problemas recomendados
- Problema de los vinos, usado en todo el capítulo (pp. 136-140).
- Subsecuencia creciente más larga (p. 140).
- Problema de la mochila (p. 142).
