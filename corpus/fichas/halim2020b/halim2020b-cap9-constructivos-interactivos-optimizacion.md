---
clave: halim2020b-cap9-constructivos-interactivos-optimizacion
libro: Halim, Halim & Effendy (2020). Competitive Programming 4, Libro 2
capitulo: 9 Rare Topics (9.30 Constructive Problem, 9.31 Interactive Problem, 9.32 Linear Programming, 9.33 Gradient Descent, 9.34 Chapter Notes)
paginas: 582-591
tipo: libro-ficha
nivel: experto
temas: [Constructivos, Problemas Interactivos, Programación Lineal, Optimización, Estrategia]
ver_tambien: [halim2020b-cap9-rmq-raiz-hld, halim2020b-cap8-np-dificiles]
referencia: Halim, S., Halim, F. y Effendy, S. (2020). Competitive Programming 4: The Lower Bound of Programming Contests in the 2020s, Book 2. Edición de los autores (Lulu). https://cpbook.net
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Steven Halim, Felix Halim y Suhendry Effendy; no se reproduce su texto.
---

# Constructivos, interactivos y optimización: guía de coach

## Para quién y cuándo
Para equipos que ya dominan los capítulos 1 a 8 y quieren los estilos de problema que, según el autor, vienen en alza. Los constructivos e interactivos son "tendencias emergentes" y valen la pena para quien compite en línea o en IOI; programación lineal y descenso de gradiente son más raros.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Problemas constructivos (cuadrados mágicos, etc.) | avanzado | ingenio, ad hoc | 9.30, pp. 582-584 |
| Problemas interactivos | avanzado | búsqueda binaria, grafos | 9.31, p. 585 |
| Programación lineal y simplex | experto | álgebra lineal | 9.32, pp. 586-588 |
| Descenso de gradiente (búsqueda local) | experto | cálculo, geometría | 9.33, p. 589 |
| Notas y lista de temas no cubiertos | mixto | ninguno | 9.34, pp. 590-591 |

## Señales de reconocimiento
- Si hay que producir una estructura que cumpla una propiedad (cuadrado mágico, palíndromos en base 2) y la solución solo es posible por construcción → problema constructivo; el autor dice que separa a los más creativos (p. 582).
- Si el juez responde a cada consulta y hay un límite de intentos (por ejemplo, adivinar un número de 1 a 1000 en 10 intentos) → interactivo; la búsqueda binaria es el recurso típico (p. 585).
- Si es una versión interactiva de un problema conocido, como el de Monty Hall o el de ciclos → mira el problema clásico primero (p. 585).
- Si hay función lineal que maximizar con restricciones lineales, con variables reales → programación lineal con simplex (p. 586).
- Si hay que minimizar una suma de distancias euclidianas a un punto libre en el plano → descenso de gradiente, como en los problemas pizza, starnotatree y wheretolive (p. 589).

## Consejos del autor
- Los problemas interactivos requieren un juez moderno con corrector propio (como los de IOI o Kattis); se usan más en IOI que en ICPC, pero algunos ICPC ya los usan (p. 585).
- Los constructivos suelen resolverse en tiempo mucho menor que otros paradigmas si se encuentra la construcción (p. 582).
- La programación lineal es el enfoque estándar para aproximar problemas difíciles de la vida real, pero rara vez es aplicable en competencia (p. 586).
- El descenso de gradiente es "extremadamente raro" como búsqueda local (p. 482).
- Por ser temas poco frecuentes, el autor avisa que no hay que invertir demasiado: saltar este capítulo no daña mucho la preparación ICPC (p. 481).
- El autor cierra con una lista de temas que no cubre: estructuras exóticas (treap, árbol splay, k-d tree), Aho-Corasick, Z, Manacher, calibres rotatorios, circulación y árbol de Gomory-Hu, entre otros; si hay interés, es un mapa de qué estudiar después (p. 590).

## Trampas y errores típicos
- En interactivos, olvidar vaciar la salida, o pasarse del número de consultas permitido, es un error habitual (adaptación).
- En problemas de descenso de gradiente, observa que el punto óptimo no cae fuera de la cuadrícula; el libro lo usa para acotar la búsqueda (p. 589).

## Problemas recomendados
- Kattis espressobucks (constructivo básico)
- UVa 01266 - Magic Square
- Kattis base2palindrome
- Kattis guess (interactivo básico con búsqueda binaria)
- Kattis askmarilyn
- Kattis cheeseifyouplease (programación lineal)
- Kattis starnotatree (descenso de gradiente)
