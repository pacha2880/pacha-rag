---
clave: halim2020a-cap3-busqueda-completa
libro: Halim, Halim & Effendy (2020). Competitive Programming 4, Libro 1
capitulo: 3.2 Complete Search
paginas: 130-147
tipo: libro-ficha
nivel: inicial
temas: [Fuerza Bruta, Backtracking, Estrategia, Optimización de Código]
ver_tambien: [halim2020a-cap3, halim2020a-cap3-dp, "Libro 1, 1.3.3, tabla de complejidad, p. 12", "Libro 2, búsqueda con bits y meet in the middle"]
referencia: Halim, S., Halim, F. y Effendy, S. (2020). Competitive Programming 4: The Lower Bound of Programming Contests in the 2020s, Book 1. Edición de los autores (Lulu). https://cpbook.net
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Steven Halim, Felix Halim y Suhendry Effendy; no se reproduce su texto.
---

# Búsqueda completa: guía de coach

## Para quién y cuándo
Para quien empieza a entrenar y ya sabe recursión y bucles anidados. Es el primer enfoque que el autor recomienda probar en un ICPC, y es la base para entender después la programación dinámica.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Cuándo usar búsqueda completa y qué esperar de ella | inicial | complejidad | 3.2, pp. 130-131 |
| Versión iterativa: bucles anidados, permutaciones, subconjuntos | inicial | bucles | 3.2.1, pp. 131-135 |
| Versión recursiva con retroceso (backtracking) | inicial | recursión | 3.2.2, pp. 135-139 |
| Siete consejos para que pase el tiempo | inicial | las dos anteriores | 3.2.3, pp. 139-142 |
| Reglas para reconocer el problema y listas de ejercicios | inicial | ninguno | 3.2.4, pp. 143-147 |

## Señales de reconocimiento
- Si piden imprimir todas las respuestas y el espacio de soluciones es igual de grande → búsqueda completa (p. 143).
- Si el trabajo total en el peor caso es menor de unos 100 millones de operaciones → búsqueda completa (p. 143).
- Si el límite de tiempo es sospechosamente grande y hay mucho que podar → búsqueda completa con poda (p. 143).
- Si la respuesta se puede calcular de antemano para todas las entradas posibles (por ejemplo, el problema de las 8 reinas tiene solo 92 soluciones) → precálculo (pp. 140, 144).
- Si es un problema NP-difícil clásico sin propiedad especial → búsqueda completa con n pequeño (p. 143).
- Si las respuestas siguen un patrón difícil de ver → corre la búsqueda en casos chicos para descubrirlo (p. 130).
- Si los estados se derivan fácil de un contador → versión iterativa; si cuesta derivarlos o quieres podar mucho → recursiva (p. 143).

## Consejos del autor
- En ICPC, intenta primero la búsqueda completa: es corta y fácil de depurar, y bien hecha no debería dar WA (p. 130).
- Estima antes de codificar si pasará el tiempo, con la tabla 1.4 de la p. 12 como punto de partida (p. 130).
- Si es fácil de escribir y probablemente pasa, hazla ya y deja el tiempo del contest para problemas más difíciles (p. 130).
- Consejos de ajuste, en orden: filtrar frente a generar, podar temprano lo inviable, aprovechar simetrías, precalcular, resolver al revés, comprimir los datos y optimizar el código (pp. 139-142).
- Los filtros iterativos son más fáciles de escribir pero más lentos; haz las cuentas para saber si bastan o si necesitas un generador recursivo con poda (p. 139).
- Si ya está optimizada y sigue en TLE, cambia de enfoque en lugar de seguir puliendo (p. 142).
- Mejora tu intuición resolviendo más problemas de cada categoría (p. 143).

## Trampas y errores típicos
- Los trucos de bajo nivel que da el libro (entrada rápida, bits en lugar de arreglos de booleanos, acceso por filas) ayudan, pero el libro avisa de que no sustituyen un algoritmo mejor (p. 142).

## Problemas recomendados
- UVa 00441 - Lotto (iterativa, seis bucles)
- UVa 00750 - 8 Queens Chess Problem (recursiva clásica, precalculable)
- UVa 11742 - Social Constraints (probar todas las permutaciones)
- UVa 00725 - Division (ejemplo de filtro)
- UVa 00151 - Power Crisis (Josephus original)
- Kattis pet (dos bucles anidados, muy simple)
