---
clave: halim2020b-cap8-flujo-emparejamiento
libro: Halim, Halim & Effendy (2020). Competitive Programming 4, Libro 2
capitulo: 8 More Advanced Topics (8.4 Network Flow, 8.5 Graph Matching)
paginas: 420-440
tipo: libro-ficha
nivel: avanzado
temas: [Grafos, Flujo, Emparejamiento, Modelado]
ver_tambien: [halim2020b-cap9-flujo-emparejamiento-raro, halim2020b-cap8-np-dificiles, halim2020b-cap8-dp-avanzada]
referencia: Halim, S., Halim, F. y Effendy, S. (2020). Competitive Programming 4: The Lower Bound of Programming Contests in the 2020s, Book 2. Edición de los autores (Lulu). https://cpbook.net
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Steven Halim, Felix Halim y Suhendry Effendy; no se reproduce su texto.
---

# Flujo en redes y emparejamiento: guía de coach

## Para quién y cuándo
Para equipos que ya dominan recorridos, caminos mínimos y árboles de expansión, y quieren los problemas "decisivos" de un set. El autor dice que si sale un problema de flujo, suele ser de los que deciden el podio. En IOI el flujo está fuera del temario, pero el autor sugiere aprenderlo igual.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Flujo máximo y corte mínimo: panorama | avanzado | grafos dirigidos con pesos | 8.4.1, p. 420 |
| Ford-Fulkerson y Edmonds-Karp | avanzado | BFS | 8.4.2-8.4.3, pp. 420-423 |
| Algoritmo de Dinic | avanzado | Edmonds-Karp | 8.4.4, pp. 423-428 |
| Modelado de grafos de flujo, clásico | avanzado | flujo máximo | 8.4.5, pp. 428-432 |
| Modelado no clásico | experto | 8.4.5 | 8.4.6, pp. 432-433 |
| Flujo en concursos (consejos) | avanzado | lo anterior | 8.4.7, pp. 433-434 |
| Variantes de emparejamiento y su dificultad | avanzado | grafos bipartitos | 8.5.1-8.5.2, pp. 435-436 |
| MCBM no ponderado | avanzado | flujo o caminos aumentantes | 8.5.3, pp. 436-439 |
| Emparejamiento ponderado y en grafos generales | experto | 8.5.3 | 8.5.4, pp. 439-440 |

## Señales de reconocimiento
- Si hay una red de tuberías o capacidades y se pregunta cuánto puede pasar de un origen a un destino → flujo máximo (p. 420).
- Si el problema parece de grafos pero no menciona flujo → puede ser flujo disfrazado; lo difícil es notarlo y modelar bien el grafo (p. 433).
- Si hay capacidades en los vértices → divide cada vértice en dos (p. 433).
- Si piden caminos disjuntos por aristas, o el corte mínimo → flujo máximo (p. 433).
- Si seleccionas pares sin repetir vértices → emparejamiento; mira primero si el grafo es bipartito y si las aristas tienen peso (p. 435).
- Si el grafo es general pero tiene pocos vértices (unos 20 o menos) → DP con bitmask en lugar de algoritmos de grafos generales (p. 436).
- Si el emparejamiento bipartito sin peso cabe en V ≤ 1500 → algoritmos de 8.5.3; con pesos, hasta unos 450 (p. 436).

## Consejos del autor
- Para no perder tiempo de concurso codificando flujo desde cero, un integrante del equipo debe preparar una buena biblioteca de flujo máximo (Dinic o push-relabel) y practicar muchos problemas (p. 433).
- El modelado de grafos es la habilidad clave y se aprende con práctica (p. 433).
- Prepara rutinas auxiliares para dividir vértices y para listar las aristas usadas en el flujo (p. 433).
- El emparejamiento general es "difícil de explicar pero polinomial"; por eso suele ser problema decisivo (p. 435).
- Algunos emparejamientos bipartitos se resuelven con el greedy del Libro 1 y no necesitan estos algoritmos (p. 435).
- El MCBM no ponderado es la variante más fácil y más común, y también se puede resolver con flujo máximo, aunque existe un algoritmo más simple (pp. 433, 435).

## Trampas y errores típicos
- No reconocer que el problema es de flujo es el mayor obstáculo, más que implementar el algoritmo (p. 433).
- Si V es impar no existe emparejamiento perfecto (p. 435).

## Problemas recomendados
- UVa 00820 - Internet Bandwidth (flujo máximo clásico)
- UVa 00563 - Crimewave
- UVa 10594 - Data Flow (ver 9.25)
- UVa 10746 - Crime Wave - The Sequel (ver 9.27)
- UVa 10911 - Forming Quiz Teams (emparejamiento pequeño con bitmask)
