---
clave: halim2020a-cap3-divide-y-venceras
libro: Halim, Halim & Effendy (2020). Competitive Programming 4, Libro 1
capitulo: 3.3 Divide and Conquer
paginas: 148-154
tipo: libro-ficha
nivel: inicial
temas: [Búsquedas y Ordenamientos, Búsqueda Binaria, Divide y Vencerás, Búsqueda Ternaria]
ver_tambien: [halim2020a-cap2-lineales, halim2020a-cap2-propias, halim2020a-cap3-busqueda-completa, halim2020a-cap3-greedy]
referencia: Halim, S., Halim, F. y Effendy, S. (2020). Competitive Programming 4: The Lower Bound of Programming Contests in the 2020s, Book 1. Edición de los autores (Lulu). https://cpbook.net
derechos: Resumen y guía de lectura propios, en español y con palabras propias, con números de página para ir al original. El libro es © Steven Halim, Felix Halim y Suhendry Effendy; no se reproduce su texto.
---

# Divide y vencerás y búsqueda binaria: guía de coach

## Para quién y cuándo
Para quien ya sabe ordenar y usar las funciones de búsqueda de la librería. Es el capítulo corto, pero el autor señala que su forma más frecuente en concursos, la búsqueda binaria, se usa de muchas formas que la mayoría desconoce. Léelo pronto: lo vas a necesitar en casi todo lo demás.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Idea general: dividir, resolver las partes y combinar | inicial | recursión | 3.3, p. 148 |
| Búsqueda binaria sobre estructuras poco comunes | inicial | arreglos ordenados | 3.3.1, pp. 148-150 |
| Método de bisección para funciones continuas | inicial | búsqueda binaria | 3.3.1, pp. 149-150 |
| Búsqueda binaria sobre la respuesta (BSTA) | inicial | búsqueda binaria, simulación | 3.3.1, pp. 150-152 |
| Búsqueda ternaria para funciones unimodales | avanzado | búsqueda binaria | 3.3.2, pp. 152-153 |
| Divide y vencerás en concursos y listas de ejercicios | inicial | lo anterior | 3.3.3, pp. 153-154 |

## Señales de reconocimiento
- Si piden el menor (o mayor) valor X tal que algo se cumple, y dado un X comprobarlo es una simulación sencilla → búsqueda binaria sobre la respuesta (p. 150).
- Si la entrada ya viene ordenada de forma especial, o la puedes ordenar una vez y consultar muchas veces → búsqueda binaria con lower_bound o upper_bound (pp. 148-149).
- Si buscas el mínimo (o máximo) de una función que primero baja y luego sube → búsqueda ternaria (p. 152).
- Si el resultado depende de una cantidad real y se acepta un error pequeño → método de bisección (p. 149).
- Si la estructura que usas (heap, árbol, Fenwick, segmentos) organiza los datos en mitades → es divide y vencerás por dentro (p. 148).

## Consejos del autor
- Según la experiencia del autor, la forma de divide y vencerás más usada en concursos es el principio de la búsqueda binaria: dedica tiempo a practicar sus variantes (p. 153).
- El libro prefiere implementar la búsqueda binaria de la respuesta con un bucle for en vez de while (prefacio, p. xxiii).
- Fuera de las búsquedas binarias hay pocos problemas "puros" de divide y vencerás; casi todos son de geometría o específicos del problema (p. 153).
- Piensa en la búsqueda binaria no como un algoritmo para arreglos, sino como una forma de reducir a la mitad cualquier espacio de respuestas ordenable (adaptación).

## Trampas y errores típicos
- Intentar búsqueda binaria sin que haya un orden o una propiedad monótona en la respuesta (el libro exige una secuencia ordenada estática, p. 148).
- Aplicar la búsqueda binaria clásica a funciones que no son monótonas: para una función con un solo mínimo se necesita la ternaria (p. 152).
- Errores de precisión con respuestas reales: el libro advierte en uno de sus ejercicios con BSTA (Kattis suspensionbridges) de tener cuidado con el error de precisión (p. 154).

## Problemas recomendados
- UVa 11057 - Exact Sum (ordenar y buscar el par objetivo)
- UVa 12192 - Grapevine (arreglo especialmente ordenado, lower_bound)
- Kattis outofsorts (varias búsquedas binarias sobre arreglo sin ordenar)
- UVa 11935 - Through the Desert (BSTA, p. 150)
- UVa 12032 - The Monkey Climbing Ladder (BSTA con simulación)
- Kattis monk (BSTA con simulación)
- UVa 10385 - Duathlon (búsqueda ternaria)
- IOI 2010 - Quality of Living (BSTA)
