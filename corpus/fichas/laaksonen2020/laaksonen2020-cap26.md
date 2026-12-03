---
clave: laaksonen2020-cap26
libro: Laaksonen (2020). Competitive Programmer's Handbook
capitulo: 26 String algorithms
paginas: 243-250
tipo: libro-ficha
nivel: avanzado
temas: [Procesamiento de Cadenas, Hashing, Trie, Algoritmo Z]
ver_tambien: [laaksonen2020-cap4, laaksonen2020-cap21, laaksonen2020-cap7]
referencia: Laaksonen, A. Competitive Programmer's Handbook (versión consultada: borrador del 3 de julio de 2018). https://cses.fi/book/book.pdf
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Antti Laaksonen; no se reproduce su texto.
---

# Algoritmos de cadenas: guía de coach

## Para quién y cuándo
Para quien ya usa mapas, conjuntos y aritmética modular. Es la entrada a los problemas de cadenas que tienen una solución cuadrática fácil y una lineal difícil. El hashing es una herramienta de uso general; léelo con calma, porque tiene riesgos de colisión que conviene entender.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Terminología: prefijo, sufijo, subcadena, rotación, período, borde | inicial | ninguno | 26.1, p. 243 |
| Trie: guardar un conjunto de cadenas | avanzado | árboles, cap. 4 | 26.2, pp. 244-245 |
| Hashing de cadenas, colisiones y parámetros | avanzado | cap. 21 | 26.3, pp. 245-247 |
| Algoritmo Z: búsqueda de patrones lineal | avanzado | 26.1 | 26.4, pp. 247-250 |

## Señales de reconocimiento
- Si hay que encontrar un patrón dentro de una cadena y la fuerza bruta cuesta O(nm) → hashing o Z, ambos O(n + m) (p. 243).
- Si hay muchas cadenas y se pregunta si una pertenece al conjunto, o por prefijos comunes → trie (p. 244).
- Si hay que comparar muchas subcadenas entre sí → hash de subcadenas, que se evalúa en O(1) tras un preproceso O(n) (p. 246).
- Si el problema pide cuántas veces se repite una subcadena o su período → algoritmo Z (p. 248).
- Si el enunciado es cuadrático con n de 10^5 y trata de cadenas → busca solución lineal o n log n (p. 243).

## Consejos del autor
- Muchos problemas de cadenas se resuelven fácil en O(n^2); el reto es hallar algoritmos O(n) u O(n log n) (p. 243).
- El hashing permite comparar subcadenas en tiempo constante, y por eso reduce soluciones cuadráticas a lineales (p. 247).
- Las colisiones son siempre posibles, pero con parámetros elegidos con cuidado la probabilidad es pequeña (p. 246).
- Para bajar aún más el riesgo, calcula varios hashes con parámetros distintos (p. 247).
- A diferencia del hashing, el algoritmo Z siempre funciona, sin riesgo de colisión (p. 249).
- Cuando n es grande, las colisiones por la paradoja del cumpleaños son un riesgo real aunque cada una sea poco probable (p. 246).

## Trampas y errores típicos
- Usar módulo una potencia de dos para el hash es peligroso: se pueden construir entradas que siempre colisionan (p. 247).
- Con muchas comparaciones, la probabilidad de alguna colisión crece mucho aunque la de una sola sea baja (p. 246).
- Un hash correcto en pruebas pequeñas puede fallar con pruebas grandes **(adaptación)**.
