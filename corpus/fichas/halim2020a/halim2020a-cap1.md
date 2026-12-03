---
clave: halim2020a-cap1
libro: Halim, Halim & Effendy (2020). Competitive Programming 4, Libro 1
capitulo: 1 Introduction
paginas: 1-51
tipo: libro-ficha
nivel: inicial
temas: [Estrategia, Mentalidad, Ad Hoc, Implementación]
ver_tambien: [halim2020a-prefacio, halim2020a-cap2-lineales, "Libro 1, 1.3.3 (tabla de complejidad), p. 12"]
referencia: Halim, S., Halim, F. y Effendy, S. (2020). Competitive Programming 4: The Lower Bound of Programming Contests in the 2020s, Book 1. Edición de los autores (Lulu). https://cpbook.net
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Steven Halim, Felix Halim y Suhendry Effendy; no se reproduce su texto.
---

# Introducción: guía de coach

## Para quién y cuándo
Primer capítulo para quien empieza o nunca ha entrenado con método. No exige conocimientos previos. Conviene releer la sección 1.3 antes de cada contest.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Qué es programación competitiva; formato de IOI e ICPC | inicial | ninguno | 1.1-1.2, pp. 1-5 |
| Teclear rápido y dominar el lenguaje | inicial | ninguno | 1.3.1, 1.3.4, pp. 6, 15 |
| Clasificar problemas por tipo y confianza | inicial | ninguno | 1.3.2, pp. 8-9 |
| Estimar si un algoritmo pasa según n | inicial | complejidad básica | 1.3.3, pp. 10-14 |
| Probar el código antes de enviar | inicial | ninguno | 1.3.5, pp. 18-20 |
| Dónde practicar; trabajo en equipo | inicial | ninguno | 1.3.6-1.3.7, pp. 21-22 |
| Entrada/salida y primeros problemas fáciles | inicial | un lenguaje | 1.4, pp. 23-30 |
| Cadenas básicas y problemas Ad Hoc por categoría | inicial | 1.4 | 1.5-1.6, pp. 31-40 |

## Señales de reconocimiento
- Si n es pequeño (unos 10 a 11 para permutaciones, 100 para O(n^4)) → una solución simple y poco elegante puede bastar; la tabla de la p. 12 liga n con complejidad tolerable.
- Si tu idea es cuadrática y n llega a 100 mil → descártala antes de codificar.
- Si no reconoces el tipo de problema → reduce a otro conocido, busca patrones o analiza casos (p. 9).
- Si un problema Ad Hoc es largo y tedioso → candidato a dejarse para mitad o final del contest (p. 33).

## Consejos del autor
- Piensa varios algoritmos y elige el más simple que pase tiempo y memoria; en entrenamiento, sin reloj, sí vale buscar el mejor.
- No codifiques hasta estar seguro de que la idea es correcta y suficientemente rápida.
- Los ejemplos del enunciado son triviales: diseña tus propios casos (bordes, tamaño máximo).
- Compara tu salida con diff, no a ojo; repite el mismo caso dos veces seguidas en una corrida.
- Ante un WA, relee el enunciado y construye casos antes de rehacer el algoritmo.
- En ICPC cada envío fallido penaliza; en IOI no hay penalidad por WA.
- Al inicio de un ICPC, cada integrante ataca por su cuenta los problemas más fáciles, sin depender del scoreboard.
- En equipo: escribir código en papel mientras otro usa el computador, preparar casos difíciles para el código del compañero, pasar el problema a quien domine ese tipo.
- Practica con editor simple, sin depender de un IDE.

## Trampas y errores típicos
- Desbordes de 32 bits (N=0 o 1, valores máximos) que el ejemplo no muestra.
- Variables sin reiniciar entre casos de una misma corrida: la repetición del caso de ejemplo lo delata.
- Entrada/salida lenta en C++ y Java con n grande; el libro da alternativas rápidas.

## Problemas recomendados
- UVa 10911 - Forming Quiz Teams (ejemplo guía, p. 1)
- Kattis moscowdream (primer AC paso a paso, p. 27)
- UVa 10646 - What is the Card? (entrada a Ad Hoc, p. 36)
- UVa 00278 - Chess (entrada a Ad Hoc de ajedrez)
- UVa 12247 - Jollo
- Los 11 problemas de la Tabla 1.3 (p. 9), para practicar la clasificación
