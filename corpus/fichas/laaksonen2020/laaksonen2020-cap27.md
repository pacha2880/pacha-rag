---
clave: laaksonen2020-cap27
libro: Laaksonen (2020). Competitive Programmer's Handbook
capitulo: 27 Square root algorithms
paginas: 251-256
tipo: libro-ficha
nivel: avanzado
temas: [Raíz Cuadrada, Estructuras de Datos, Consultas de Rango, Mo]
ver_tambien: [laaksonen2020-cap9, laaksonen2020-cap28, laaksonen2020-cap7, laaksonen2020-cap8]
referencia: Laaksonen, A. Competitive Programmer's Handbook (versión consultada: borrador del 3 de julio de 2018). https://cses.fi/book/book.pdf
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Antti Laaksonen; no se reproduce su texto.
---

# Algoritmos con raíz cuadrada: guía de coach

## Para quién y cuándo
Para quien ya conoce árboles de Fenwick y de segmentos (cap. 9) y complejidad amortizada (cap. 8). Son técnicas que se ubican entre lo lineal y lo logarítmico; aparecen cuando no sabes ninguna estructura más fina. El algoritmo de Mo es el más reutilizable y de nivel avanzado.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Estructura de bloques: modificar en O(1), sumar en O(raíz de n) | avanzado | cap. 9 | pp. 251-252 |
| Combinar dos algoritmos: lotes y umbrales | avanzado | cap. 2 | 27.1, pp. 252-254 |
| Particiones de enteros: pocos valores distintos | avanzado | cap. 7 | 27.2, pp. 254-255 |
| Algoritmo de Mo para consultas offline | avanzado | cap. 8 | 27.3, pp. 255-256 |

## Señales de reconocimiento
- Si la solución cuadrática es lenta y la logarítmica es difícil de armar → prueba una versión con raíz cuadrada (p. 251).
- Si hay modificaciones y consultas de rango, y la estructura que conoces no calza → divide el arreglo en bloques de tamaño raíz de n (p. 251).
- Si tienes dos algoritmos, uno bueno para casos de un tipo y otro para el contrario → combínalos con un umbral para tener O(n raíz de n) (p. 252).
- Si te piden sumas con muchos pesos y la suma total es acotada → hay solo O(raíz) valores distintos, así que agrupa (p. 254).
- Si hay consultas de rango que se pueden responder en cualquier orden (offline) → algoritmo de Mo (p. 255).
- Si las consultas dependen de un rango activo que se mueve → Mo, que mantiene el rango y lo ajusta (p. 255).

## Consejos del autor
- La raíz cuadrada se ve como un "logaritmo de pobre": mejor que lineal, peor que logarítmico, pero rápida en la práctica (p. 251).
- No hace falta usar el valor exacto de la raíz como tamaño de bloque; se puede ajustar según el problema (p. 252).
- La idea de combinar es dividir las operaciones en O(raíz) lotes de O(raíz) operaciones y reconstruir entre lotes (p. 253).
- En Mo, el truco está en el orden en que se procesan las consultas (p. 255).
- Una de las razones para conocer estas técnicas es que pueden bastar donde una estructura más compleja no encaja (p. 251) **(adaptación)**.

## Trampas y errores típicos
- Mo solo sirve si las consultas pueden responderse offline y si el rango activo se puede ajustar rápido al mover sus extremos (p. 255).
- Un tamaño de bloque mal elegido deshace la ventaja; comprueba el balance entre las dos partes (p. 252).
- Con n de unos 10^5 o 10^6, n por raíz de n puede ser demasiado ajustado; revisa constantes **(adaptación)**.
