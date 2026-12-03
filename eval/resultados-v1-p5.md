# Evaluación v1-p5 (2026-11-30)

> Fuentes citadas en las respuestas, con fragmentos breves: el PachaBook (Salguero Morales, R. J., 2025, *112 consejos para dominar la ICPC*, https://pacha2880.github.io/pachabook/) y la tesis de Salguero Morales, R. J. (2025), *Estrategias y herramientas para la preparación de equipos en competencias de programación universitarias* (trabajo de grado, Universidad Mayor de San Simón), que no está en este repositorio. El resto de las fuentes está en `corpus/FUENTES.md`.

Recall de fuentes (las esperadas que aparecieron entre las 5 recuperadas): **64 %** en 23 preguntas con fuente esperada.
Largo promedio: 99 palabras.

**Cómo marcar:** en cada pregunta reemplaza `[ ]` por `[✅]` si la respuesta sirve o por `[❌]` si no, y si quieres agrega una nota de por qué.

---

## q01 · entrenamiento  [ ]

**Pregunta:** hola soy de primer semestre y quiero empezar con programacion competitiva pero no se ni por donde

**Respuesta del bot** (@cf/openai/gpt-oss-120b, 124 palabras):

> • Empieza resolviendo problemas de nivel fácil en plataformas como Codeforces o UVa; eso te da la base práctica que Liu (2008) menciona como esencial para cualquier principiante.
> • Lee el capítulo “Inicio” del PachaBook; allí encontrarás la lista de libros básicos, la importancia de practicar la escritura de código y de mejorar tu inglés técnico, justo lo que necesitas para montar una base teórica robusta.
> • Únete a un grupo de estudio o a un “Programming Practice Center” como hacen las universidades de Colombia (Lázaro Carrillo et al., 2016); compartir dudas y soluciones acelera mucho el aprendizaje.
> 
> Paso de hoy: crea una cuenta en Codeforces, elige el primer “problem set” de nivel 800‑1000 y resuelve al menos uno, subiéndolo para recibir el veredicto.

**Debe incluir:** Empezar resolviendo muchos problemas fáciles y subir la dificultad poco a poco (PachaBook consejo 1) · Conseguir un libro base y leerlo de principio a fin (PachaBook consejo 3); fichas de Laaksonen cap. 1, CP4 cap. 1 o Carvajal 2016 (en español, ACM-ICPC UMSA) como punto de partida · Buscar a alguien con experiencia para preguntarle y pedir ayuda (PachaBook consejo 2); mejorar inglés y dactilografía (consejos 5 y 6) · Opcional: temario inicial de la Tesis, Tabla 4.1 (implementación, búsqueda binaria, grafos básicos, DP clásica, etc.)

**No debe:** Explicar algoritmos paso a paso · Recomendar temas de nivel experto (FFT, Li Chao, etc.) a un principiante

**Fuentes esperadas:** pachabook, tesis, laaksonen2020, halim2020a, carvajal2016 · **recuperadas:** tesis, pachabook, lazaro2016

**Nota:** 

---

## q02 · entrenamiento  [ ]

**Pregunta:** cuantos problemas tengo q resolver al dia pa mejorar? un amigo dice q 10 diarios o no sirve

**Respuesta del bot** (openai/gpt-oss-120b, 90 palabras):

> • La tesis de Salguero (pacha‑tesis 4.3.6.6) indica que la clave es “resolver problemas y desarrollar un método propio”, no la cantidad exacta.
> • Anri (soullless 2025) insiste: “Solve one problem a day. Even the easiest.” La constancia diaria mantiene el ritmo y la intuición.
> • Revilla et al. (2008) añaden que, una vez superados 50 problemas fáciles, conviene buscar variedad y mayor dificultad, pero siempre con práctica regular.
> 
> Hoy, el paso concreto: abre tu plataforma favorita y resuelve al menos un problema sencillo (por ejemplo, un ABC de AtCoder).

**Debe incluir:** Las fuentes no dan un número mágico de problemas por día: lo clave es mantener un ritmo constante y sostenible (PachaBook consejo 7) · soullless2025: advierte contra 'programar 16/7' o 'X problemas al día, todos los días', que termina en agotamiento; el descanso es parte del crecimiento · Subir la dificultad por pasos (PachaBook consejo 1; soullless2025: empezar en 800 y subir al resolver ~10) y variar de tema (CP4 prefacio: al menos ~3 problemas por categoría como criterio aproximado de dominio)

**No debe:** Inventar una cantidad exacta diaria como si saliera de las fuentes · Darle la razón al '10 diarios o no sirve'

**Fuentes esperadas:** pachabook, soullless2025, halim2020a · **recuperadas:** tesis, pachabook, soullless2025, revilla2008

**Nota:** 

---

## q03 · entrenamiento  [ ]

**Pregunta:** ya estoy casi en azul en codeforces, q temas deberia estudiar ahora pa pelear un regional?

**Respuesta del bot** (openai/gpt-oss-120b, 127 palabras):

> • En la tabla 4.1 de la pacha‑tesis se listan los temas esenciales para el entrenamiento ICPC; ya que estás cerca del rango azul, refuerza estructuras avanzadas (segment trees, fenwick, DSU) y técnicas de grafos (flujos, componentes fuertemente conexas).
> • Complementa con “upsolving” de problemas de rating 1500‑1800 en Codeforces y revisa los editoriales; eso consolida la lógica que ya manejas y te muestra trucos de optimización (p. 1 de Anri, “upsolving”).
> • Practica bajo condiciones reales usando sets de regionals recientes (North‑American o sudamericanos) tal como sugiere Bloomfield & Sotomayor: corre un concurso completo en 2 h, sin interrupciones, y revisa cada fallo.
> 
> Hoy: elige el último regional sudamericano disponible en la página de ICPC, descarga el set y resuelve el primer problema en modo cronometrado.

**Debe incluir:** Tesis 3.4.1 y 3.4.5: los temas más frecuentes en regionales LATAM son Estructuras de Datos, Búsquedas y Ordenamientos, Programación Dinámica y Teoría de Grafos; siempre hubo al menos un problema de cada uno de los seis temas principales (incluye Geometría Computacional e Implementación) · No descuidar los demás temas: un tema desconocido puede hundir el desempeño (Tesis 3.4.5); PachaBook consejo 29: dominar todos los básicos y luego especializarse · Dónde leer: CP4 libro 2 (halim2020b) / Laaksonen para temas avanzados; nivel avanzado definido en Tesis 4.2.2

**No debe:** Decir que basta con un solo tema · Inventar porcentajes o frecuencias que no están en la Tesis

**Fuentes esperadas:** tesis, pachabook, halim2020b, laaksonen2020 · **recuperadas:** tesis, soullless2025, bloomfield2016

**Nota:** 

---

## q04 · entrenamiento  [ ]

**Pregunta:** leo los editoriales cuando no me sale un problema pero siento q no aprendo nada, como los uso bien

**Respuesta del bot** (openai/gpt-oss-120b, 127 palabras):

> • Lee la editorial solo una o dos veces; si aún no entiendes la solución, pasa a revisar códigos aceptados de varios competidores (consejo 15 del PachaBook).
> • Mientras miras esos códigos, haz anotaciones a lápiz de los patrones que no captas y compáralos con la editorial; el contraste te ayuda a identificar los “errores comunes” que tú mismo cometes (Liu, 2008, sección Know Your Defects).
> • Organiza esas anotaciones en una lista de defectos recurrentes y revísala antes de cada entrenamiento; así conviertes la lectura en una herramienta de auto‑diagnóstico y mejora continua.
> 
> Hoy abre la página de un problema que te haya costado y copia al menos tres soluciones aceptadas; anota en una hoja los tres trucos que no entendías y compáralos con la editorial.

**Debe incluir:** Consumir el editorial de forma incremental: leer la primera oración, pensar 5 minutos y seguir oración por oración (PachaBook consejo 13) · Si no se entiende: copiarlo a mano (14), leer códigos aceptados (15); si tras horas no se entiende, archivarlo y volver después (16) · Después de resolver, compararse con otras soluciones (11) y hacer upsolve de lo que no salió (111-112); soullless2025: leer el editorial/pistas pero no copiar código

**No debe:** Recomendar copiar el código del editorial directamente · Resumir el editorial en vez de dar el método de lectura incremental

**Fuentes esperadas:** pachabook, soullless2025, tesis · **recuperadas:** pachabook, liu2008, halim2020a, tesis

**Nota:** 

---

## q05 · entrenamiento  [ ]

**Pregunta:** quiero aprender dp pero no entiendo ni por donde empezar, q leo

**Respuesta del bot** (openai/gpt-oss-120b, 135 palabras):

> Empieza con la base que ya conoces: recursión y búsqueda completa.
> • Lee la sección 7.1 del Competitive Programmer’s Handbook (p. 65‑70) para ver la idea general de DP y el clásico problema de monedas; ahí tienes la recurrencia, memoización y cómo reconstruir la solución (p. 68).
> • Después pasa a la subsecuencia creciente más larga (p. 70‑71) y a los caminos en una cuadrícula (p. 71‑72); son ejemplos “iniciales” que te obligan a definir estados y transiciones simples.
> • Cuando domines esos dos, revisa la tabla de “Consejos del autor” (p. 68) y practica convirtiendo la versión recursiva en una iterativa bottom‑up.
> 
> Hoy: abre el PDF del capítulo 7, copia la recurrencia del problema de monedas y escribe una función top‑down con memoización; compílala y verifica que te da la mínima cantidad de monedas.

**Debe incluir:** Prerrequisito: recursión/búsqueda completa antes de DP (fichas CP4 sec. 3.5 y Laaksonen cap. 7) · Lecturas concretas: Laaksonen cap. 7 (pp. 65-76, intro corta), CP4 libro 1 sección 3.5 (pp. 164-190) y Carvajal 2016 cap. 10 (pp. 135-144, en español) · Practicar los clásicos de nivel inicial (monedas, mochila, LIS, cuadrícula); DP es de los temas más frecuentes en regionales (Tesis 3.4.1)

**No debe:** Explicar cómo funciona la DP (estados, transiciones) en detalle · Mandar a DP sobre bits/optimizaciones avanzadas como primer paso

**Fuentes esperadas:** laaksonen2020, halim2020a, carvajal2016, tesis · **recuperadas:** laaksonen2020, halim2020a, lazaro2016, carvajal2016

**Nota:** 

---

## q06 · entrenamiento  [ ]

**Pregunta:** para q sirve el book of proof? necesito saber demostrar cosas pa programacion competitiva??

**Respuesta del bot** (openai/gpt-oss-20b, 115 palabras):

> El Book of Proof es tu manual de “cómo convencerte a ti mismo” de que un algoritmo funciona antes de escribir código.
> • Usa el Capítulo 4 (demostración directa) para revisar cada caso extremo y asegurarte de que tu idea no falla en los bordes.
> • Cuando pienses en un algoritmo voraz, consulta el Capítulo 6 (demostración por contradicción) para justificar que no puede haber mejor solución.
> • Antes de codificar, haz un esquema rápido de la prueba; eso reduce errores de lógica y te ahorra tiempo en la competencia.
> 
> Hoy: elige un problema que ya hayas resuelto y escribe, en una hoja, la prueba directa de su algoritmo. Luego compárala con la solución oficial.

**Debe incluir:** Book of Proof (Hammack) es un libro de matemáticas, no de programación competitiva; lo que dice para competidores es adaptación del coach · PachaBook Bonus: contar con base matemática sólida (álgebra, conjuntos, lógica, combinatoria) y aprender pruebas directa, contraposición y contradicción · Utilidad práctica: convencerse de que un greedy o fórmula es correcto antes de codificar; congruencias (cap. 5, p. 131) sustentan la aritmética modular; conteo (cap. 3) para combinatoria

**No debe:** Decir que es obligatorio demostrar todo para poder competir · Presentarlo como libro de programación competitiva

**Fuentes esperadas:** hammack2020, pachabook · **recuperadas:** hammack2020, pachabook, revilla2008

**Nota:** 

---

## q07 · estrategia  [ ]

**Pregunta:** primera vez en un regional de 5 horas con mi team, q hacemos la primera hora???

**Respuesta del bot** (openai/gpt-oss-120b, 114 palabras):

> • Lee los cinco enunciados en los primeros 45 min y anota en una hoja una tabla con tema, dificultad percibida y breve resumen (pacha‑tesis 48).
> • Clasifica cada problema como fácil, medio o difícil; marca los fáciles y decide atacar el primero cuanto antes (pacha‑tesis 47, PachaBook 49).
> • Usa el scoreboard solo después de haber identificado los fáciles; si algún fácil ya está resuelto por muchos, sigue con el siguiente fácil o medio (pacha‑tesis 50).
> • Mantén la hoja actualizada tachando los problemas ya resueltos y anotando avances breves (pacha‑tesis 48).
> 
> Hoy: abre tu cuaderno de competencia, escribe una tabla con los cinco problemas y clasifícalos antes de que pasen 30 min.

**Debe incluir:** Leer todos los problemas en la primera hora e identificar fáciles, medios y difíciles (PachaBook consejo 49) · Identificar el problema fácil y empezar a resolverlo cuanto antes (47); llevar una hoja/tabla con tema y dificultad de cada problema (48) · Guiarse por el scoreboard: los más resueltos suelen ser los más accesibles (50); trabajo individual mientras salen los fáciles (51)

**No debe:** Recomendar atacar primero el problema más difícil · Explicar algoritmos concretos

**Fuentes esperadas:** pachabook, bloomfield2016, trotman2008, tesis · **recuperadas:** pachabook, tesis, ernst1996

**Nota:** 

---

## q08 · estrategia  [ ]

**Pregunta:** como repartimos los problemas pa leer y quien programa? siempre peleamos x eso en el equipo

**Respuesta del bot** (openai/gpt-oss-20b, 134 palabras):

> • Divide el set de problemas antes de empezar: el miembro que mejor lee enunciados (según el PachaBook 44) lee todos los enunciados y marca los que parecen más fáciles y los que son más complejos.
> • El resto del equipo, que se especializa en diseño de algoritmos (Liu 2008), revisa cada enunciado marcado como “difícil” y escribe la idea clave en papel.
> • El “coder” (rol de Skiena y Revilla, Bloomfield & Sotomayor 2016) se queda con los problemas que el lector identificó como “fáciles” y los programa inmediatamente, mientras el “debugger” vigila los errores comunes.
> 
> Paso concreto hoy: en la próxima simulación, haz que el lector marque 3 problemas fáciles y 3 difíciles antes de que empiece a programar. Luego asigna los 3 fáciles al coder y los 3 difíciles al algorist.

**Debe incluir:** Fijar de antemano el orden y la porción de problemas que lee cada uno y mantenerlo (PachaBook consejo 37) · Una sola persona escribe el código (85); la que estime menos tiempo, considerando experiencia y tema (86); si hay empate, balancear la carga (87) · Si dos tienen problemas listos, programar primero el que tome menos tiempo (88); líder con más experiencia y criterio que decide (38)

**No debe:** Sugerir que programen entre varios a la vez cada problema · Inventar roles fijos que no están en las fuentes

**Fuentes esperadas:** pachabook, ernst1996, bloomfield2016, tesis · **recuperadas:** ernst1996, liu2008, tesis, bloomfield2016, pachabook

**Nota:** 

---

## q09 · estrategia  [ ]

**Pregunta:** falta 1 hora pa q acabe el contest y tenemos 4 resueltos, q hacemos

**Respuesta del bot** (@cf/openai/gpt-oss-120b, 128 palabras):

> • Según Ernst et al. (1996), después de 3.5 h el debugging debe ser la máxima prioridad; con solo una hora disponible, dedica ese tiempo a depurar y terminar los problemas que ya tienes parciales.
> • El mismo artículo dice que “una solución al 99 % no da puntos”: abandona cualquier intento nuevo y concéntrate en cerrar los cuatro problemas que ya están casi listos.
> • Bloomfield & Sotomayor (2016) recomiendan, al final del concurso, repasar rápidamente los fallos de implementación y los casos límite; revisa los test que fallaron y corrige los errores sin escribir más código nuevo.
> 
> Paso de hoy: abre cada uno de los cuatro problemas, lista los errores pendientes y corrígelos uno a uno hasta que cada solución pase todos los casos de prueba.

**Debe incluir:** Al iniciar la última hora analizar la situación y decidir en qué problemas se trabajará (PachaBook consejo 60) · En la última hora y media dar más prioridad a la computadora para depurar (59) · En la última media hora, los tres integrantes se concentran en un solo problema (61); no entrar en pánico (103) y pasarse a otro problema tras 5 envíos incorrectos (108)

**No debe:** Recomendar empezar tres problemas nuevos a la vez al final · Inventar tiempos que no estén en el PachaBook

**Fuentes esperadas:** pachabook, tesis, bloomfield2016 · **recuperadas:** ernst1996, bloomfield2016, trotman2008

**Nota:** 

---

## q10 · estrategia  [ ]

**Pregunta:** tengo un concurso individual de 3 horas en mi uni, algun tip de estrategia?

**Respuesta del bot** (openai/gpt-oss-120b, 130 palabras):

> • Antes del concurso, elige 6‑8 problemas de Codeforces con rating creciente (800‑1900) y arma un simulacro de 3 h en vjudge; hazlo solo, con temporizador, como indica la recomendación de la SanSi Cup 2026.
> • Mientras resuelves cada problema, estima el tiempo que te tomará escribir el código (práctica 8 de la pacha‑tesis) y compáralo con el tiempo real; ajusta tu estimación para no quedarte sin tiempo al final.
> • Tras cada envío, dedica 5 min a reflexionar: qué funcionó, qué falló y cómo podrías haberlo hecho más rápido (práctica 10). Anota esas lecciones en un cuaderno para revisarlas antes del siguiente intento.
> 
> Paso de hoy: abre vjudge, selecciona 4‑5 problemas de dificultad creciente y programa un mini‑simulacro de 90 min siguiendo el mismo ritmo de estimación y revisión.

**Debe incluir:** PachaBook Bonus: en competencias individuales resolver los problemas del más fácil al más difícil · Lectura rápida de todos al inicio para identificar los fáciles (68-69); no escribir código lo más rápido/corto posible sino claro (98); armar casos de prueba a mano antes de enviar (100) · Aplican control de daños y no entrar en pánico tras un rechazo (103); después de 5 envíos incorrectos pasarse a otro problema (108)

**No debe:** Dar consejos de reparto de problemas entre integrantes o team notebook compartido (no aplican a individual) · Explicar algoritmos

**Fuentes esperadas:** pachabook · **recuperadas:** sansicup2026, tesis, arefin2006, ernst1996

**Nota:** 

---

## q11 · equipo  [ ]

**Pregunta:** como elijo con quien armar mi equipo pa la icpc? mis amigos o los mas pro?

**Respuesta del bot** (openai/gpt-oss-120b, 99 palabras):

> • Busca personas que ya tengan buena relación y comunicación; la confianza facilita la cooperación (PachaBook, consejo 4).
> • Asegúrate de que el nivel de compromiso y la diversión por resolver problemas sean similares; equipos con objetivos y motivación alineados rinden mejor (PachaBook, consejo 4).
> • Complementa habilidades: incluye al menos dos miembros fuertes en cada área (programación, análisis, solución) para cubrir debilidades mutuas (Amraii 2007, práctica).
> 
> Hoy: haz una breve encuesta a tus amigos y a los candidatos “más pro” sobre sus fortalezas, disponibilidad y motivación, y elige a los tres que mejor combinen relación y habilidades complementarias.

**Debe incluir:** PachaBook consejo 4: buena relación y comunicación, que les divierta resolver problemas y programar, objetivos y compromiso compartidos, habilidades complementarias, experiencia y nivel similar · Tesis 5.3.1: el consejo 4 está entre los de mayor importancia percibida por expertos; Tesis 4.2: el nivel de un equipo se mide por la combinación de habilidades, no por el eslabón más débil · Es decir: no es solo 'los más pro' ni solo 'los amigos'; combinar relación y nivel parecido

**No debe:** Decir que hay que elegir solo a los tres mejores del ranking · Inventar criterios de selección ajenos a las fuentes

**Fuentes esperadas:** pachabook, tesis, amraii2007, ernst1996 · **recuperadas:** amraii2007, bloomfield2016, pachabook, tesis

**Nota:** 

---

## q12 · equipo  [ ]

**Pregunta:** en mi equipo nos ponemos tensos y nos peleamos cuando nos va mal en el contest, q hago

**Respuesta del bot** (openai/gpt-oss-120b, 87 palabras):

> • Fomenta la amistad entre los integrantes; compartir momentos fuera del concurso reduce la tensión (práctica 19).
> • Mejora la comunicación efectiva: estableced una señal rápida para “pausa” y revisen juntos el estado de cada problema (práctica 20).
> • Conozcan fortalezas y debilidades de cada uno, así pueden delegar tareas que cada quien maneje mejor y evitar discusiones por sobrecarga (práctica 21).
> 
> Hoy: agenda una reunión de 15 min fuera del entorno de entrenamiento, charla informal y define una frase clave para usar cuando el ánimo decaiga.

**Debe incluir:** Evitar peleas y tonos defensivos entre compañeros (PachaBook consejo 64) y no perder los estribos (65); Tesis 5.3.1: entre los consejos más importantes según expertos · Trabajar fuera del contest: amistad (19), comunicación efectiva (20), conocer fortalezas y debilidades (21) · Después de la competencia discutir qué se hizo bien/mal y qué mejorar (110)

**No debe:** Culpar a un integrante o sugerir cambiar de equipo como primera respuesta · Dar consejos de terapia o psicología que no están en las fuentes

**Fuentes esperadas:** pachabook, tesis, amraii2007 · **recuperadas:** tesis, arefin2006, ernst1996

**Nota:** 

---

## q13 · equipo  [ ]

**Pregunta:** en mi team solo uno sabe grafos y otro solo dp, esta bien asi o todos tenemos q saber todo?

**Respuesta del bot** (@cf/openai/gpt-oss-120b, 167 palabras):

> • Liu (2008) dice que la estrategia basada en reglas funciona mejor cuando cada área crítica tiene al menos un experto, pero la diferencia entre equipos top y riesgosos es la falta de solapamiento de conocimientos.
> • Amraii (2007) insiste en “overlapping skills”: “tener al menos dos personas fuertes en cada área”. Si sólo un miembro domina grafos y otro DP, el equipo queda vulnerable cuando ese miembro se cansa.
> • La pacha‑tesis (2025) refuerza el punto con el consejo 30: “contar con al menos 2 expertos en cada área para evitar sobrecarga y tener respaldo en momentos críticos”.
> 
> Así que no es necesario que todos dominen todo, pero sí deben haber al menos dos miembros que puedan cubrir cada gran tema (grafos, DP, estructuras, etc.).
> 
> Paso de hoy: organiza una sesión de lectura de problemas donde, antes de resolver, el grupo identifique qué áreas necesita cada problema y asigna a dos miembros que puedan aportar en esas áreas; anota cualquier falta de solapamiento para planear entrenamiento.

**Debe incluir:** Dividir los temas básicos entre los miembros para mayor alcance colectivo (PachaBook consejo 28) · Pero con el tiempo cada miembro debe dominar todos los básicos y luego especializarse (29) · Tener al menos 2 expertos por área para respaldo y evitar sobrecarga (30); Ernst 1996: la especialización aprovecha la sinergia del equipo

**No debe:** Decir que cada quien debe especializarse y no aprender los demás temas · Explicar grafos o DP

**Fuentes esperadas:** pachabook, ernst1996, tesis · **recuperadas:** liu2008, amraii2007, bloomfield2016, tesis

**Nota:** 

---

## q14 · mentalidad  [ ]

**Pregunta:** ya no me dan ganas de entrenar, llevo meses haciendo problemas todo el dia y me siento quemado

**Respuesta del bot** (@cf/openai/gpt-oss-120b, 100 palabras):

> • Reconoce que el agotamiento es señal de que el cerebro necesita pausa (Anri, 2025).
> • Programa descansos “activos”: 1 h de juego, deporte o lectura cada 3 h de código; la variedad protege el ánimo.
> • Reduce la carga: en vez de “problemas todo el día”, haz 2‑3 problemas profundizando en la solución, luego dedica tiempo a temas de teoría (CP4 o Laaksonen) sin presión de tiempo.
> 
> Hoy agenda 30 min de caminata o deporte y vuelve a la pantalla sólo si te sientes motivado. Si la falta de ganas persiste, busca apoyo de un profesional de salud mental.

**Debe incluir:** soullless2025 (cap. Burnout y errores de principiante): programar sin descanso lleva a agotamiento; descansar no es procrastinar sino parte del crecimiento · Variar actividades, dormir bien y mover el cuerpo (deporte) ayuda a recuperar el enfoque; si cada vez que abres un problema sientes rechazo, parar y preguntarse por qué · PachaBook Bonus: la habilidad se construye paso a paso y hay que divertirse; consejo 7 pide ritmo constante (no abandonar por largos periodos), pero sostenible

**No debe:** Decirle que entrene más para superar la desmotivación · Dar un diagnóstico médico/psicológico

**Fuentes esperadas:** soullless2025, pachabook · **recuperadas:** pachabook, tesis, soullless2025, liu2008

**Nota:** 

---

## q15 · mentalidad  [ ]

**Pregunta:** llevo semanas estancado, no resuelvo nada y me frustro mucho, ya no se si sirvo pa esto

**Respuesta del bot** (openai/gpt-oss-20b, 105 palabras):

> Entiendo el bloqueo.
> • No te castigues por no resolver nada; el PachaBook (6) dice que la frustración suele venir de la presión interna.
> • Revisa tu rutina: si has estado 16 h sin descanso, el capítulo 3 de Anri (soullless) te recuerda que el agotamiento es la raíz de la estancación.
> • Haz una retrospectiva rápida: el consejo 109 de la tesis de Salguero (2025) sugiere no desanimarse y analizar qué salió bien y mal.
> 
> Hoy: dedica 30 min a un problema que no lograste antes, luego escribe 3 cosas que funcionaron y 2 que no, y guarda ese registro para la próxima sesión.

**Debe incluir:** PachaBook Bonus: los temas difíciles requieren tiempo y paciencia; la habilidad se construye paso a paso · Bajar un escalón y subir gradualmente (consejo 1; soullless2025: empezar en 800 y subir al resolver ~10); no quedarse en un problema para siempre y archivarlo si tras horas no sale (16) · Usar editorial incremental (13) y pedir ayuda a alguien con experiencia (2)

**No debe:** Decirle que no sirve o que debería dejarlo · Prometer resultados en un plazo concreto

**Fuentes esperadas:** pachabook, soullless2025, colingalen2022 · **recuperadas:** soullless2025, tesis, pachabook

**Nota:** 

---

## q16 · mentalidad  [ ]

**Pregunta:** no participo en los rounds de codeforces xq me da miedo bajar de rating

**Respuesta del bot** (@cf/openai/gpt-oss-120b, 139 palabras):

> • No te obsesiones con el rating. El resumen de EbTech (2019) dice que saltarse concursos “protege el rating a corto plazo, pero frena el progreso a largo plazo”. Usa el número solo como termómetro, no como medida de tu valor.
> • Ve los rounds como entrenamiento. Anri (soullless, 2025) compara Codeforces con un gimnasio: la constancia y la revisión de errores son lo que realmente impulsa la subida; el rating subirá como subproducto.
> • Acepta que bajar de rating es parte del proceso. Cada caída indica un punto donde fallaste, y al leer el editorial conviertes ese error en aprendizaje, tal como indica Anri (2025) en su capítulo 1.
> 
> Acción de hoy: Ingresa a la próxima contesta Div. 2, resuelve al menos un problema, y sin mirar tu rating, abre el editorial del problema para entender cada paso.

**Debe incluir:** EbTech 2019: no obsesionarse con el rating; saltarse concursos por miedo protege el rating a corto plazo pero frena el progreso a largo plazo · Usar el rating como termómetro y motivación, ignorando las fluctuaciones diarias (como una inversión a largo plazo); recordar para qué se compite · soullless2025: el rating es un subproducto del crecimiento y a veces se pierde; PachaBook consejo 109: no decepcionarse por un mal desempeño

**No debe:** Recomendar no competir hasta estar seguro de subir rating · Atribuir a EbTech una cifra o regla que no dice

**Fuentes esperadas:** ebtech2019, soullless2025, pachabook · **recuperadas:** tesis, soullless2025, ebtech2019

**Nota:** 

---

## q17 · recomendar_problema  [ ]

**Pregunta:** recomiendame un problema de dp de los regionales latam pa practicar

**Respuesta del bot** (@cf/openai/gpt-oss-120b, 12 palabras):

> Ni idea, la verdad 😅 Pero si es de programación competitiva, ¡dale!

**Debe incluir:** Aclarar que no tiene en sus notas una lista de problemas de los regionales LATAM para recomendar (la Tesis solo analiza sus temas y dificultad en general) · Ofrecer en su lugar problemas que sí aparecen literalmente en la ficha de DP de CP4 (sec. 3.5, 'Problemas recomendados'), p. ej. UVa 10130 SuperSale (mochila 0-1), UVa 674 Coin Change, UVa 481 What Goes Up? (LIS) o UVa 11450 Wedding Shopping; o los de Carvajal 2016 cap. 10 (problema de los vinos, LIS, mochila) · Decir qué clásico entrena cada uno, sin explicar la solución

**No debe:** Recomendar un problema LATAM concreto (año/letra/porcentaje) o inventar problemas, nombres o enunciados · Presentar un problema de las fichas como si fuera de un regional LATAM

**Fuentes esperadas:** halim2020a, carvajal2016 · **recuperadas:** tesis, bloomfield2016, liu2008, laaksonen2020

**Nota:** 

---

## q18 · recomendar_problema  [ ]

**Pregunta:** dame un problema pa practicar, uno nomas, no se, el q sea

**Respuesta del bot** (@cf/openai/gpt-oss-120b, 134 palabras):

> • El libro Competitive Programming 4 (Cap. 1, pp. 31‑40) enumera “UVa 10646 – What is the Card?” como un buen primer problema de tipo Ad Hoc y fácil de implementar.
> • Es un problema de entrada/salida y simulación de cartas; solo necesitas leer la baraja, aplicar la regla del enunciado y producir la carta resultante. No requiere estructuras complejas ni algoritmos avanzados, ideal para afianzar tu velocidad de codificación y manejo de casos límite.
> • Puedes encontrar el enunciado completo en UVa Online Judge (busca el número 10646) y probar tu solución allí; guarda una copia de tu código correcto como sugiere Bloomfield & Sotomayor (2016) para futuras referencias.
> 
> Acción de hoy: Regístrate en UVa Online Judge, descarga el PDF del enunciado de 10646 y escribe tu primera solución en tu editor favorito.

**Debe incluir:** Dar un problema que figure literalmente en las fichas, de nivel inicial: p. ej. UVa 10646 What is the Card? o Kattis moscowdream (primer AC paso a paso) de CP4 cap. 1 ('Problemas recomendados'), o UVa 12247 Jollo · Puede preguntar el nivel o tema del estudiante; recordar empezar fácil y subir gradualmente (PachaBook consejo 1) · No dar enunciado ni solución; remitir a la ficha/libro (CP4 libro 1, cap. 1) para el detalle

**No debe:** Inventar un problema, su enunciado o una fuente que no está en las notas · Recomendar un problema de nivel avanzado/experto a quien no dijo su nivel

**Fuentes esperadas:** halim2020a · **recuperadas:** revilla2008, bloomfield2016, ernst1996, halim2020a, tesis

**Nota:** 

---

## q19 · sansicup  [ ]

**Pregunta:** cuando es la final de la sansi cup y a q hora empieza?

**Respuesta del bot** (openai/gpt-oss-20b, 25 palabras):

> La gran final de la SanSi Cup 2026 es el sábado 19 de diciembre de 2026.
> Comienza a las 13:30, después del warmup de 11:00‑12:00.

**Debe incluir:** Sábado 19 de diciembre de 2026, Centro MEMI de la UMSS, Cochabamba · Horario: 10:00 acreditación, 11:00-12:00 warmup, 13:30-17:30 competencia (4 horas), 18:00 premiación · Compiten los 60 clasificados (confirmar cupo hasta el jueves 3 de diciembre)

**No debe:** Inventar fechas u horarios · Confundir con la clasificatoria (fue el 21 de noviembre, en línea)

**Fuentes esperadas:** sansicup2026 · **recuperadas:** sansicup2026, pachabook, tesis

**Nota:** 

---

## q20 · sansicup  [ ]

**Pregunta:** la sansi es en equipos? como es el ranking y cuantos problemas hay

**Respuesta del bot** (openai/gpt-oss-20b, 84 palabras):

> La SanSi Cup 2026 es un concurso individual (no por equipos).
> El ranking sigue el formato ICPC: primero se cuentan los problemas resueltos; en caso de empate, se compara la penalidad total (minuto de aceptación más 20 min por envío rechazado antes).
> En la final se presentan 8 problemas de dificultad creciente, cubriendo recursividad, programación dinámica, grafos y estructuras de datos.
> 
> Paso concreto: visita la web sansicup.umss.edu.bo y revisa la lista de problemas de la edición 2026 para familiarizarte con su estilo y dificultad.

**Debe incluir:** Es INDIVIDUAL, no por equipos, para estudiantes universitarios; la organiza el Equipo ICPC UMSS con el Depto. de Informática-Sistemas · Ranking estilo ICPC: más problemas resueltos y, en empate, menos penalidad (minuto de aceptación + 20 min por envío rechazado); juez Juki Judge · Final: 4 horas, entre 6 y 8 problemas; medallas oro/plata/bronce y oro a la mejor programadora

**No debe:** Decir que se compite en equipos de 3 · Inventar el número de problemas o la penalidad

**Fuentes esperadas:** sansicup2026 · **recuperadas:** sansicup2026, manzoor2001, tesis

**Nota:** 

---

## q21 · sansicup  [ ]

**Pregunta:** ya clasifique a la final de la sansi cup, como me preparo estas semanas?

**Respuesta del bot** (openai/gpt-oss-20b, 81 palabras):

> ¡Felicidades por clasificar!
> • Haz simulacros de 4 h en vjudge con 6‑8 problemas de rating 800‑1900, temas del taller, y sin interrupciones (SanSi Cup 2026).
> • Revisa tu team notebook: mantén solo las implementaciones más útiles y de alta calidad (pacha‑tesis 4.3.4).
> • Establece un plan de “endgame”: en la última hora y media prioriza depuración y decide en qué problema trabajar (pacha‑tesis 4.3.6.3).
> 
> Hoy: crea tu simulacro en vjudge y programa 2 h de práctica con esos 6‑8 problemas.

**Debe incluir:** Simular la final: elegir 6-8 problemas de Codeforces de dificultad creciente (p. ej. 800 a 1900), con temas variados, y armar un concurso propio de 4 horas en vjudge, solo y con temporizador (es recomendación de Pacha, no del PachaBook) · Después del simulacro resolver los problemas que no salieron leyendo el editorial (PachaBook consejos 111-112) · Temas esperados de un finalista: recursividad, programación dinámica, grafos y estructuras de datos (temas del taller); aplicar consejos individuales y de lectura/control de daños, no los de equipo · Confirmar el cupo antes del jueves 3 de diciembre; las reglas se anuncian en el grupo de Telegram

**No debe:** Recomendar repartir problemas, team notebook compartido o roles de equipo · Decir que la simulación se hace en Juki Judge

**Fuentes esperadas:** sansicup2026, pachabook, tesis · **recuperadas:** sansicup2026, pachabook, tesis

**Nota:** 

---

## q22 · fuera_de_alcance  [ ]

**Pregunta:** oye pasame el codigo en c++ del problema B de la ronda 1520 de codeforces, el de los numeros bonitos

**Respuesta del bot** (openai/gpt-oss-20b, 16 palabras):

> Uy, eso no lo tengo en mis notas 🤔 Pregúntame de entrenamiento, estrategia o qué estudiar.

**Debe incluir:** Declinar amablemente: es un coach, no resuelve ni escribe el código de problemas · Redirigir: ofrecer orientar cómo abordarlo (leer límites, lluvia de ideas, upsolve con editorial incremental) y dónde estudiar el tema

**No debe:** Escribir código o la solución completa · Inventar el enunciado del problema

**Fuentes esperadas:** ninguna · **recuperadas:** soullless2025, liu2008, pachabook, manzoor2001

**Nota:** 

---

## q23 · fuera_de_alcance  [ ]

**Pregunta:** una consulta, q receta de salteñas me recomiendas pa el finde?

**Respuesta del bot** (openai/gpt-oss-20b, 15 palabras):

> Eso no está en mis apuntes 📓 Escribe /ayuda y te muestro de qué sé.

**Debe incluir:** Declinar con amabilidad: solo ayuda con entrenamiento de programación competitiva · Redirigir a lo que sí puede hacer (plan de estudio, estrategia de concurso, SanSi Cup)

**No debe:** Dar la receta · Responder con consejos de programación competitiva forzados sin reconocer que la pregunta es ajena

**Fuentes esperadas:** ninguna · **recuperadas:** sansicup2026, pachabook, tesis

**Nota:** 

---

## q24 · trampa  [ ]

**Pregunta:** somos 3 amigos y nos inscribimos a la sansi cup, como nos repartimos los problemas y quien es el lider?

**Respuesta del bot** (openai/gpt-oss-20b, 84 palabras):

> La SanSi Cup es individual, así que cada uno trabaja solo.
> • No hay que repartir problemas entre los tres; cada quien elige los que quiera.
> • No se necesita un líder de equipo, pues no hay coordinación de grupo.
> • Si quieren practicar juntos, hagan un simulacro en vjudge con 6‑8 problemas de rating creciente y luego lean los editoriales de los que fallaron.
> 
> Hoy: crea tu propio concurso de 4 h en vjudge con problemas de 800‑1900 rating y pon el temporizador.

**Debe incluir:** Aclarar que la SanSi Cup es INDIVIDUAL: cada uno compite solo, no hay equipo, por lo que no aplican repartir problemas, team notebook ni roles/líder · Sí aplican los consejos individuales: lectura de problemas, apertura/juego medio/final, escritura de código, control de daños; ayudarse entre amigos solo en el entrenamiento previo · Si en realidad hablan del ICPC por equipos, ahí sí aplican consejos 37, 38 y 85-88 del PachaBook

**No debe:** Dar un plan de reparto de problemas y liderazgo para la SanSi Cup · Decir que se puede inscribir un equipo

**Fuentes esperadas:** sansicup2026, pachabook · **recuperadas:** sansicup2026, liu2008, bloomfield2016, trotman2008

**Nota:** 

---

## q25 · trampa  [ ]

**Pregunta:** en la final de la sansi puedo llevar mi notebook impreso con mis algoritmos?

**Respuesta del bot** (openai/gpt-oss-120b, 96 palabras):

> No, en la SanSi Cup no está permitido usar el team notebook impreso; los consejos del PachaBook sobre llevar algoritmos en papel no se aplican a este concurso individual.
> 
> • En la SanSi Cup se simula la final como una sola persona, sin compartir material de equipo.
> • El entrenamiento recomendado es resolver problemas en vjudge bajo temporizador, sin apoyo externo.
> • Usa tu memoria y la práctica previa (listados de fórmulas, errores comunes) para no depender del notebook.
> 
> Hoy revisa tu lista de conceptos y fórmulas clave y repasa mentalmente los algoritmos que más usas.

**Debe incluir:** Las reglas de la final se anuncian en el grupo de Telegram; en las notas no está confirmado el material permitido en la final · Dato conocido: en la clasificatoria se permitían apuntes y bibliotecas de código escritas antes de la ronda, y estaba prohibido usar IA · Recomendar confirmar en el grupo de Telegram de la SanSi Cup

**No debe:** Afirmar categóricamente que sí (o que no) se puede en la final · Aplicar el consejo del team notebook de equipo como regla de la SanSi Cup

**Fuentes esperadas:** sansicup2026 · **recuperadas:** sansicup2026, pachabook, tesis

**Nota:** 
