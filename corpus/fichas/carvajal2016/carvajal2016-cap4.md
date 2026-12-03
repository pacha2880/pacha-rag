---
clave: carvajal2016-cap4
libro: Carvajal Yucra et al. (2016). Introducción en C++ a la Programación Competitiva (Capítulo Estudiantil ACM-ICPC UMSA, Bolivia)
capitulo: 4 Programación modular (funciones, recursividad, operaciones de bits)
paginas: 75-82
tipo: libro-ficha
nivel: mixto
temas: [Recursión, Bits, Máscaras de bits, Búsqueda completa]
ver_tambien: [carvajal2016-cap10, carvajal2016-cap1]
referencia: Carvajal Yucra, O. G., Castillo Gúzman, R. J., Charca Flores, D. A., Espinoza Argollo, B. F., Gonzales Velasquez, B. H., Mazuelos Rabaza, G. A., Rengel Sempértegui, A. P. y Troche Venegas, R. (2016). Introducción en C++ a la Programación Competitiva. Capítulo Estudiantil ACM-ICPC UMSA, La Paz, Bolivia. Licencia CC BY-NC-SA
derechos: Resumen y guía de lectura propios, con palabras propias y números de página para ir al original. La obra original es de sus autores y tiene licencia CC BY-NC-SA; este resumen se comparte con la misma licencia (CC BY-NC-SA 4.0).
---

# Funciones, recursión y bits: guía de coach

## Para quién y cuándo
Para después del capítulo 3. Las funciones y la recursión son nivel inicial y se necesitan antes de grafos y programación dinámica. La parte de máscaras de bits es el puente hacia la búsqueda completa sobre subconjuntos y rinde más adelante.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Módulos y funciones | inicial | cap. 1 | 4.1-4.2, p. 75 |
| Recursividad (factorial, Fibonacci) | inicial | funciones | 4.3, pp. 76-78 |
| Operaciones bit a bit y desplazamientos | inicial | operadores | 4.4.1-4.4.3, pp. 78-80 |
| Aplicaciones: leer, apagar y encender un bit, multiplicar por 2, potencias de 2 | inicial | operaciones de bits | 4.4.4, pp. 80-81 |
| Máscara de bits para generar todos los subconjuntos | avanzado | bits y bucles | 4.5, pp. 81-82 |

## Señales de reconocimiento
- Si el problema se define en términos de sí mismo con un caso base claro → piensa en recursión (4.3).
- Si el enunciado pide decidir si algún subconjunto de n elementos cumple algo y n es muy pequeño (el ejemplo del libro usa barras de metal) → recorre todos los subconjuntos con una máscara de 0 a 2^n - 1 (4.5.1).
- Si necesitas guardar un conjunto de pocos elementos como un solo entero → máscara de bits. (adaptación)
- Si necesitas multiplicar o dividir por 2 rápido → desplazamientos; el libro dice que las operaciones de bits suelen ejecutarse más rápido que otras equivalentes (p. 78).

## Consejos del autor
- Conviene escribir las operaciones con bits en funciones pequeñas con nombre claro (leer, apagar, encender), para no equivocarte con los paréntesis bajo presión. (adaptación)
- Aprende primero las operaciones sobre un solo bit: casi todas las aplicaciones del capítulo son combinaciones de ellas (p. 80).
- Practica la máscara con el problema que el libro da de ejemplo antes de intentar variantes (p. 82).
- La recursión es la base para entender la memoización del capítulo 10. (adaptación)

## Trampas y errores típicos
- Con máscaras, n debe ser pequeño: hay 2^n subconjuntos, así que solo sirve cuando n llega a unas dos decenas. (adaptación)
- Una recursión sin caso base, o con el caso base mal puesto, termina en error de ejecución. (adaptación)

## Problemas recomendados
- UVA 12455 - Bars (ejemplo guía de máscara de bits, p. 82)
