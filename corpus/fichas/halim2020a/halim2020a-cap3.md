---
clave: halim2020a-cap3
libro: Halim, Halim & Effendy (2020). Competitive Programming 4, Libro 1
capitulo: 3 Problem Solving Paradigms (visión general: 3.1 y 3.7)
paginas: 129-131, 191
tipo: libro-ficha
nivel: mixto
temas: [Estrategia, Fuerza Bruta, Búsquedas y Ordenamientos, Algoritmos Golosos, Programación Dinámica]
ver_tambien: [halim2020a-cap3-busqueda-completa, halim2020a-cap3-divide-y-venceras, halim2020a-cap3-greedy, halim2020a-cap3-dp]
referencia: Halim, S., Halim, F. y Effendy, S. (2020). Competitive Programming 4: The Lower Bound of Programming Contests in the 2020s, Book 1. Edición de los autores (Lulu). https://cpbook.net
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Steven Halim, Felix Halim y Suhendry Effendy; no se reproduce su texto.
---

# Paradigmas de resolución: visión general y orden de estudio

## Para quién y cuándo
Para quien ya domina arreglos, ordenamiento y las estructuras del capítulo 2 y se pregunta con cuál de los cuatro enfoques atacar un problema, o en qué orden estudiarlos. El autor lo nombra el capítulo que hay que dominar sí o sí, sobre todo para IOI. Léelo antes de grafos.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Por qué no basta la fuerza bruta: cuatro tareas con el mismo arreglo | inicial | complejidad básica | 3.1, p. 129 |
| Búsqueda completa | inicial | recursión | ver halim2020a-cap3-busqueda-completa |
| Divide y vencerás, con búsqueda binaria | inicial | arreglos ordenados | ver halim2020a-cap3-divide-y-venceras |
| Greedy | avanzado | ordenamiento, cola de prioridad | ver halim2020a-cap3-greedy |
| Programación dinámica | avanzado | recursión, búsqueda completa | ver halim2020a-cap3-dp |
| Comparación de las cuatro técnicas y consejo final | mixto | todo lo anterior | 3.7, p. 191 |

## Señales de reconocimiento
- Si el mismo problema se puede atacar con varios enfoques → el libro propone el orden de prueba: búsqueda completa, DP, greedy, divide y vencerás (p. 191).
- Si tu búsqueda completa bien hecha falla → lo esperable es TLE, no WA; si un greedy no clásico falla, lo esperable es WA (pp. 130, 161).
- Si la intuición del tipo de problema no basta → resuelve más problemas de cada categoría para afinarla (p. 143).

## Consejos del autor
- No memorices soluciones, salvo los greedy clásicos; interioriza el proceso de pensamiento y las estrategias (p. 191).
- Concentra el estudio en este orden: búsqueda completa, DP, greedy y divide y vencerás, porque hay más problemas de búsqueda completa en los ejercicios del libro que de DP o greedy (p. 191).
- Muchos problemas de IOI o ICPC combinan más de una de estas técnicas; el Libro 2 profundiza (p. 191).
- Aplicar fuerza bruta a todo no sirve para rendir bien en concursos (p. 129).
- Si tu mejor idea es una búsqueda completa y n es pequeño, puede ser la solución correcta: el libro dice que existen problemas difíciles que solo se resuelven con búsqueda completa ingeniosa (p. 130).
- En IOI, la búsqueda completa suele recibir solo una fracción pequeña del puntaje, pero conviene enviarla si no hay algo mejor (p. 130).
- Cuando el problema es NP-difícil y n es grande, los métodos de este capítulo ya no alcanzan y se pasa a heurísticas que el IOI y el ICPC casi no usan (p. 191).

## Trampas y errores típicos
- Seguir puliendo una búsqueda completa que ya está optimizada y sigue en TLE: el libro sugiere cambiar de enfoque (p. 142).
- Creer que dominar los clásicos equivale a dominar DP (p. 187).

## Problemas recomendados
Los problemas están en las fichas de cada sección; el libro los agrupa por técnica y marca con asterisco los de práctica obligada.
