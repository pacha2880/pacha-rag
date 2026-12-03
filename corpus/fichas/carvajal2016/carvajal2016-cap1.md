---
clave: carvajal2016-cap1
libro: Carvajal Yucra et al. (2016). Introducción en C++ a la Programación Competitiva (Capítulo Estudiantil ACM-ICPC UMSA, Bolivia)
capitulo: Prefacios y 1 Introducción a la programación en C++
paginas: 15-40 (los prefacios no llevan número)
tipo: libro-ficha
nivel: inicial
temas: [Lenguaje, C++, Entrada/Salida, Mentalidad, Estrategia]
ver_tambien: [carvajal2016-cap2, carvajal2016-cap3]
referencia: Carvajal Yucra, O. G., Castillo Gúzman, R. J., Charca Flores, D. A., Espinoza Argollo, B. F., Gonzales Velasquez, B. H., Mazuelos Rabaza, G. A., Rengel Sempértegui, A. P. y Troche Venegas, R. (2016). Introducción en C++ a la Programación Competitiva. Capítulo Estudiantil ACM-ICPC UMSA, La Paz, Bolivia. Licencia CC BY-NC-SA
derechos: Resumen y guía de lectura propios, con palabras propias y números de página para ir al original. La obra original es de sus autores y tiene licencia CC BY-NC-SA; este resumen se comparte con la misma licencia (CC BY-NC-SA 4.0).
---

# Introducción a C++ y consejos de los prefacios: guía de coach

## Para quién y cuándo
Para quien llega a la programación competitiva en Bolivia sin haber tocado C++ o viniendo de otro lenguaje. Es lo primero que se lee, en la primera semana de entrenamiento. Los prefacios valen aunque ya sepas programar, porque contienen la parte de mentalidad.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
| Herramientas, compilador, editor y consejos de estilo | inicial | ninguno | 1.1, pp. 15-17 |
| Ciclo escribir-compilar-ejecutar, sintaxis, comentarios | inicial | ninguno | 1.2.1-1.2.2, pp. 17-20 |
| Tipos de datos, variables y constantes | inicial | ninguno | 1.2.3-1.2.4, pp. 20-21 |
| Lectura e impresión con cin/cout y scanf/printf | inicial | variables | 1.2.5, pp. 21-27 |
| Operadores, incluidos los de bits | inicial | tipos de datos | 1.2.6, pp. 27-31 |
| if, switch, for, while, break y continue | inicial | operadores | 1.3, pp. 31-39 |

## Señales de reconocimiento
- Si tu código compila pero la salida difiere en espacios o saltos de línea → revisa el formato exacto de impresión (1.2.5). (adaptación)
- Si los números del enunciado superan lo que cabe en un entero normal → mira la tabla de tipos de la p. 20 y considera long long. (adaptación)
- Si vas a repetir una operación sobre muchos datos → es un caso de for o while; elige según sepas de antemano el número de vueltas. (adaptación)

## Consejos del autor
- Haz esto porque te gusta y te divierte, no porque alguien te obligue; practica todo lo que puedas mientras tengas ganas (Prefacio 2).
- Busca amigos con el mismo interés: sirven para comentar problemas atascados y para encontrar ideas.
- Cuando aprendas un algoritmo nuevo, explícaselo a otros: así lo entiendes mejor y ensayas explicar tu idea al equipo en un concurso por equipos como ICPC.
- Contexto local: los autores cuentan que en Bolivia antes casi no había a quién preguntar ni material en español; el libro nace para quien no domina inglés. Aun así recomiendan el inglés, porque casi todos los jueces y tutoriales lo usan.
- Prefacio 1 (Jhonatan Castro): recomienda el libro a competidores de la ACM-ICPC y de la Olimpiada de Informática, y también a quien apunte a Google Code Jam o Facebook Hacker Cup.
- Acuerda con tu equipo un estilo de código común y comenta mucho, aunque cueste algo de tiempo (1.1.4).
- Recomienda conocer C o algo de otro lenguaje derivado; entre las herramientas incluye un editor sencillo o un IDE, tiempo y paciencia (1.1.3).
- El libro desaconseja el Bloc de notas y Dev-C++; lista Code::Blocks y Notepad++ entre las opciones en Windows (1.1.3).

## Trampas y errores típicos
- Dos formas de leer y escribir (cin/cout y scanf/printf) conviven en el libro; elige una y aprende bien su formato (1.2.5).
- Los caracteres con tilde o ñ en el código pueden dar error de compilación en un juez (se menciona en el cap. 2, p. 41).
