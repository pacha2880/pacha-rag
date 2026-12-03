---
clave: carvajal2016-cap2
libro: Carvajal Yucra et al. (2016). Introducción en C++ a la Programación Competitiva (Capítulo Estudiantil ACM-ICPC UMSA, Bolivia)
capitulo: 2 Introducción a los jueces virtuales de programación
paginas: 41-52
tipo: libro-ficha
nivel: inicial
temas: [Jueces, Veredictos, Estrategia, Subtareas, Olimpiada boliviana]
ver_tambien: [carvajal2016-cap1, carvajal2016-cap10]
referencia: Carvajal Yucra, O. G., Castillo Gúzman, R. J., Charca Flores, D. A., Espinoza Argollo, B. F., Gonzales Velasquez, B. H., Mazuelos Rabaza, G. A., Rengel Sempértegui, A. P. y Troche Venegas, R. (2016). Introducción en C++ a la Programación Competitiva. Capítulo Estudiantil ACM-ICPC UMSA, La Paz, Bolivia. Licencia CC BY-NC-SA
derechos: Resumen y guía de lectura propios, con palabras propias y números de página para ir al original. La obra original es de sus autores y tiene licencia CC BY-NC-SA; este resumen se comparte con la misma licencia (CC BY-NC-SA 4.0).
---

# Jueces virtuales de programación: guía de coach

## Para quién y cuándo
Léelo apenas sepas escribir un programa que lea y escriba datos, antes de tu primer envío a un juez. Es el capítulo con más contexto boliviano: menciona el juez usado en la olimpiada nacional.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Qué es un juez virtual y cómo evalúa | inicial | cap. 1 | 2.1, p. 41 |
| Veredictos: AC, WA, CE, RTE, TLE, PE, MLE | inicial | ninguno | 2.1, pp. 41-42 |
| Cómo enviar a un juez estándar | inicial | ninguno | 2.2, pp. 42-44 |
| Formatos especiales: Code Jam y Hacker Cup (enviar archivo de salida) | inicial | cap. 1 | 2.2, pp. 44-45 |
| Formato TopCoder (clase y función, sin entrada/salida) | inicial | C++ básico | 2.2, pp. 46-48 |
| CMS: IOI y olimpiada boliviana, puntaje por subtareas | inicial | ninguno | 2.2, pp. 48-51 |
| Notas del capítulo | inicial | ninguno | 2.3, p. 52 |

## Señales de reconocimiento
- Si el veredicto es TLE → sospecha de la complejidad de tu idea o de un bucle infinito; el libro avisa que a veces un TLE aparece en lugar de un RTE y solo la experiencia lo distingue.
- Si el veredicto es RTE → busca divisiones entre cero o accesos fuera del rango de un arreglo.
- Si el veredicto es PE → te sobra o falta un espacio o salto de línea.
- Si el enunciado habla de subtareas con puntaje → estás en un juez tipo CMS (olimpiada/IOI).
- Si el enunciado pide implementar una función y no menciona entrada → es un problema al estilo TopCoder o con grader.

## Consejos del autor
- Con CMS, resuelve primero la subtarea fácil; no te obsesiones con el problema completo (p. 50).
- Las subtareas tienen condiciones distintas: no importa tener un "if" con una solución diferente para cada una si eso suma puntos; gana quien más puntos acumula.
- En concursos con botón "Play!" para ver el puntaje, ese botón puede estar limitado: no lo uses en todos los envíos (p. 49).
- Los jueces de este tipo son muy parecidos entre sí; no te asustes al cambiar de juez (p. 44).
- Los jueces en línea son el principal medio de entrenamiento; los concursos periódicos de CodeChef, Codeforces y TopCoder sirven para ganar velocidad (2.3, p. 52).
- Contexto local: CMS, el juez de la IOI y de la Olimpiada Boliviana de Informática, no tiene versión en línea conocida por los autores con muchos problemas; es solo para concursos.
- En TopCoder el libro recomienda bajar la arena de escritorio y practicar con los SRM; la versión web beta le parecía inestable en 2016.

## Trampas y errores típicos
- No dejes un main de pruebas en un problema con grader; coméntalo antes de enviar (p. 51).
- En lenguajes como Java, el nombre de la clase lo fija cada juez (p. 44).
- Con Code Jam y Hacker Cup se envía el archivo de salida generado, no solo el código; la lectura por archivo se puede hacer con redirección de consola (p. 45).

## Problemas recomendados
- TopCoder SRM 144 Div 2, problema de 200 puntos (Time), usado como ejemplo de formato (p. 47).
