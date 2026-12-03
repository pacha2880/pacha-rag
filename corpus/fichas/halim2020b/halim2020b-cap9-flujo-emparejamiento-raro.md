---
clave: halim2020b-cap9-flujo-emparejamiento-raro
libro: Halim, Halim & Effendy (2020). Competitive Programming 4, Libro 2
capitulo: 9 Rare Topics (9.24 Push-Relabel, 9.25 Min Cost Max Flow, 9.26 Hopcroft-Karp, 9.27 Kuhn-Munkres, 9.28 Edmonds' Matching, 9.29 Chinese Postman)
paginas: 566-581
tipo: libro-ficha
nivel: experto
temas: [Grafos, Flujo, Emparejamiento, Modelado]
ver_tambien: [halim2020b-cap8-flujo-emparejamiento, halim2020b-cap8-np-dificiles]
referencia: Halim, S., Halim, F. y Effendy, S. (2020). Competitive Programming 4: The Lower Bound of Programming Contests in the 2020s, Book 2. Edición de los autores (Lulu). https://cpbook.net
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Steven Halim, Felix Halim y Suhendry Effendy; no se reproduce su texto.
---

# Flujo y emparejamiento raros: guía de coach

## Para quién y cuándo
Para quien ya tiene una biblioteca de flujo máximo (Dinic) y emparejamiento bipartito del capítulo 8 y quiere las variantes raras. Léelo solo si el flujo es tu especialidad en el equipo; el resto puede dejarlo.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Push-relabel, flujo máximo alternativo | experto | Dinic | 9.24, pp. 566-570 |
| Flujo máximo de costo mínimo (MCMF) | experto | flujo máximo, caminos mínimos | 9.25, pp. 571-572 |
| Hopcroft-Karp (MCBM) | experto | emparejamiento bipartito | 9.26, p. 573 |
| Kuhn-Munkres (emparejamiento bipartito ponderado) | experto | MCBM | 9.27, pp. 574-576 |
| Algoritmo de Edmonds (emparejamiento general) | experto | MCBM | 9.28, pp. 577-579 |
| Cartero chino | experto | grafos eulerianos, bitmask | 9.29, pp. 580-581 |

## Señales de reconocimiento
- Si cada arista del flujo tiene capacidad y también un costo por unidad → flujo de costo mínimo (p. 571).
- Si hay que enviar dos caminos disjuntos por aristas con costo mínimo → MCMF (UVa 10806, p. 572).
- Si piden un emparejamiento bipartito con peso mínimo o máximo → algoritmo húngaro (Kuhn-Munkres); en cuadrículas pequeñas a veces basta DP con bitmask o fuerza bruta (p. 575).
- Si el grafo no es bipartito, es mediano y se pide un emparejamiento perfecto → algoritmo de Edmonds; el autor lo llama "extremadamente raro" (p. 577).
- Si hay que recorrer todas las aristas de un grafo con costo mínimo, repitiendo las necesarias → cartero chino; no es NP-difícil (p. 580).

## Consejos del autor
- Push-relabel es solo una alternativa a Dinic y Edmonds-Karp; no necesitas dominarlo si tu Dinic ya funciona (p. 566).
- Hopcroft-Karp tiene mejor cota en el peor caso que el algoritmo de caminos aumentantes, pero es más largo de escribir; el autor prefiere el más corto salvo que el caso lo requiera (p. 573).
- El autor dice que probablemente no necesitamos Hopcroft-Karp en concursos si ya tenemos el método de caminos aumentantes (p. 435).
- Un problema de emparejamiento general ponderado es difícil; con V pequeño sirve DP con bitmask (p. 436).
- Si necesitas imprimir un recorrido euleriano del cartero chino, usa Hierholzer del Libro 1 (p. 581).

## Trampas y errores típicos
- No confundir MCMF con flujo máximo común: la solución no es la misma aunque el grafo sí lo sea (p. 571).
- El cartero chino sobre grafos generales requiere emparejar los vértices de grado impar; olvidarlo da respuestas cortas (p. 580).

## Problemas recomendados
- UVa 10594 - Data Flow (MCMF básico)
- Kattis mincostmaxflow
- UVa 10806 - Dijkstra, Dijkstra
- UVa 10746 - Crime Wave - The Sequel (ponderado)
- Kattis aqueducts
- UVa 11439 - Maximizing the ICPC (Edmonds)
- Kattis joggingtrails (cartero chino)
