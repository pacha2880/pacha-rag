---
clave: laaksonen2020-cap5
libro: Laaksonen (2020). Competitive Programmer's Handbook
capitulo: 5 Complete search
paginas: 47-56
tipo: libro-ficha
nivel: inicial
temas: [Búsqueda Completa, Backtracking, Estrategia]
ver_tambien: [laaksonen2020-cap10, laaksonen2020-cap6, laaksonen2020-cap7, laaksonen2020-cap19]
referencia: Laaksonen, A. Competitive Programmer's Handbook (versión consultada: borrador del 3 de julio de 2018). https://cses.fi/book/book.pdf
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Antti Laaksonen; no se reproduce su texto.
---

# Búsqueda completa: guía de coach

## Para quién y cuándo
Es la primera técnica "de verdad" y la que conviene tener a la mano en cualquier problema. Léela antes de greedy y DP. Requiere saber recursión y estimar complejidad (cap. 2). La parte de meet in the middle sube de nivel y puede dejarse para después.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Generar subconjuntos: recursión o bits | inicial | recursión | 5.1, pp. 47-48 |
| Generar permutaciones: recursión o next_permutation | inicial | recursión | 5.2, pp. 49-50 |
| Backtracking (ejemplo de las reinas) | inicial | 5.1-5.2 | 5.3, pp. 50-51 |
| Podar la búsqueda, con ejemplo de caminos en cuadrícula | avanzado | 5.3 | 5.4, pp. 51-54 |
| Meet in the middle | avanzado | subconjuntos, ordenar | 5.5, pp. 54-56 |

## Señales de reconocimiento
- Si n es pequeño (alrededor de 20 para subconjuntos, 10 para permutaciones) → fuerza bruta (p. 47, ver también cap. 2).
- Si el problema pide contar o elegir entre todas las soluciones, y hay tiempo → búsqueda completa: es fácil de implementar y siempre correcta (p. 47).
- Si construyes la solución paso a paso y puedes saber pronto que no se completará → backtracking con poda (p. 51).
- Si una búsqueda sobre 2^n subconjuntos es demasiado lenta pero se puede partir en dos mitades y combinar → meet in the middle, que pasa de 2^n a 2^(n/2) (p. 54).
- Si el problema es un camino que visita todas las casillas → recorrido con poda (p. 51).

## Consejos del autor
- La búsqueda completa es un buen punto de partida: si es muy lenta, se pasa a greedy o DP (p. 47).
- Para subconjuntos, el autor presenta dos métodos y deja a elección del lector el más cómodo (p. 47).
- Poda "con inteligencia": detecta lo antes posible que una solución parcial no se puede completar (p. 51).
- Las podas más útiles son las que ocurren al inicio de la búsqueda, arriba del árbol (p. 54).
- Aun observaciones simples pueden reducir mucho el tiempo: en el ejemplo, de 483 segundos a 0,6, casi 1000 veces más rápido (p. 54).
- Mide el tiempo y el número de llamadas después de cada optimización para ver cuánto aporta (p. 52).
- Usa simetrías para dividir el trabajo a la mitad (p. 52).

## Trampas y errores típicos
- Con las reinas, el número de soluciones crece de forma exponencial: n = 16 ya tarda cerca de un minuto con el método del libro (p. 51).
- Para valores grandes de n no se conoce forma eficiente de contar; el récord citado se calculó con muchos recursos (p. 51).
