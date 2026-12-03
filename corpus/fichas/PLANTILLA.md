# Plantilla: ficha de coach (una por capítulo o sección grande)

**Idea:** el bot es un **coach**, no un profesor. La ficha le dice *qué* estudiar, *cuándo*, *por qué* y *dónde leerlo*. Nunca explica *cómo funciona* un algoritmo. En la literatura de RAG la ficha hace el papel de un "nodo resumen" de RAPTOR (Sarthi et al., ICLR 2024): un nivel de abstracción por encima del texto, en lugar del texto mismo.

Escribe en **español**, en tus propias palabras: resumen, no traducción ni copia. Las citas textuales van solo si son muy cortas (menos de 15 palabras) y entre comillas. Largo del cuerpo, sin contar frontmatter ni tabla: **300 a 500 palabras**. Si un capítulo trata varios temas grandes (p. ej. CP4 cap. 3: búsqueda completa, divide y vencerás, greedy y DP), escribe **una ficha por sección** (`<libro>-cap<N>-<seccion>`) en vez de pasarte del tamaño.

**Rúbrica de nivel** (cap. 4 de la tesis):
- **inicial:** lo que necesita alguien en su primer año. Lenguaje, implementación, ordenar, búsqueda binaria, estructuras básicas, recorridos de grafo, DP clásica (mochila, LIS), aritmética modular.
- **avanzado:** lo que separa a quien resuelve 3 o 4 problemas en un regional de quien resuelve 6 o más. Árbol de segmentos, LCA, flujo básico, DP con bits o sobre árboles, hashing, geometría con cápsula convexa.
- **experto:** lo que solo usan equipos que pelean el podio o el mundial. Estructuras persistentes, Li Chao, FFT, optimizaciones de DP, autómata de sufijos, centroid decomposition.

**Atribución:** si una señal o consejo es una adaptación tuya y no algo que dice el libro (p. ej. aplicar una técnica de demostración a un greedy), termina la viñeta con **(adaptación)**. El bot nunca debe atribuirle al autor algo que el autor no dijo.

```markdown
---
clave: <libro>-cap<N>            # p. ej. halim2020a-cap1
libro: <referencia corta>        # p. ej. Halim, Halim & Effendy (2020). Competitive Programming 4, Libro 1
capitulo: <número y título original>
paginas: <rango de páginas IMPRESAS del libro>
tipo: libro-ficha
nivel: <inicial | avanzado | experto | mixto>   # niveles del cap. 4 de la tesis
temas: [<tag1>, <tag2>]          # en español, usando los tags generales de la tesis si aplican
ver_tambien: [<clave de otra ficha o "libro, sección, página">]   # qué leer después
---

# <título del capítulo en español>: guía de coach

## Para quién y cuándo
Una o dos frases: en qué momento del entrenamiento conviene leer esto y qué hay que saber antes.

## Mapa de temas
| Tema | Nivel | Prerrequisitos | Dónde leerlo |
|---|---|---|---|
(una fila por sección relevante; "Dónde leerlo" = sección y páginas)

## Señales de reconocimiento
- "Si el problema … → piensa en …" (3 a 8 viñetas). Solo patrones que el libro sugiera o que se deduzcan directo de él.

## Consejos del autor
- Consejos explícitos de práctica, estrategia, errores comunes, depuración y mentalidad (3 a 10 viñetas). Si el capítulo casi no tiene consejos, dilo en una línea en vez de inventarlos.

## Trampas y errores típicos (opcional)
- Desbordes, entrada/salida lenta, constantes de tiempo, casos borde que el libro señale. Omite la sección si no hay.

## Problemas recomendados
- Los que el libro marca como recomendados o "must try" (ID del juez + nombre), como máximo 8. Si no hay, omite la sección.
```

**No incluir:** explicaciones de cómo funciona un algoritmo, pseudocódigo, código, demostraciones ni complejidades detalladas (basta "es O(n log n)" si sirve para decidir qué usar).

**Excepción, libros que no son de programación competitiva** (*Book of Proof* de Hammack): no se usa la plantilla completa. Va **un solo archivo** (`hammack2020.md`) con una sección `##` por capítulo, cada una de **80 a 150 palabras**: de qué trata el capítulo, páginas, y cuándo le sirve a un competidor (marcado como **(adaptación)**). Sin tabla de subsecciones, sin señales detalladas, sin ejercicios.

**Capítulos sin valor de coach** (prefacio vacío, índice, notación pura): se omiten o se marcan en una línea. **Prefacios e introducciones con consejos de práctica o de concurso** se resumen con más detalle, porque son lo más valioso para el bot.
