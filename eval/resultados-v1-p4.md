# Evaluación v1-p4 (2026-11-30)

> Fuentes citadas en las respuestas, con fragmentos breves: el PachaBook (Salguero Morales, R. J., 2025, *112 consejos para dominar la ICPC*, https://pacha2880.github.io/pachabook/) y la tesis de Salguero Morales, R. J. (2025), *Estrategias y herramientas para la preparación de equipos en competencias de programación universitarias* (trabajo de grado, Universidad Mayor de San Simón), que no está en este repositorio. El resto de las fuentes está en `corpus/FUENTES.md`.

Recall de fuentes (las esperadas que aparecieron entre las 5 recuperadas): **64 %** en 23 preguntas con fuente esperada.
Largo promedio: 81 palabras.

**Cómo marcar:** en cada pregunta reemplaza `[ ]` por `[✅]` si la respuesta sirve o por `[❌]` si no, y si quieres agrega una nota de por qué.

---

## q01 · entrenamiento  [ ]

**Pregunta:** hola soy de primer semestre y quiero empezar con programacion competitiva pero no se ni por donde

**Respuesta del bot** (@cf/openai/gpt-oss-120b, 139 palabras):

> • Empieza resolviendo problemas sencillos en un juez en línea (UVa, Codeforces, AtCoder). El PachaBook indica que los primeros pasos deben ser “resolver problemas, buscar guía y practicar la escritura”.
> • Estudia la base teórica: según Liu (2008) citado en la tesis, una base sólida incluye clasificación, búsqueda, greedy y DP básica; dedica al menos una hora a leer un capítulo de “Competitive Programming” (Steven Halim) y anota los conceptos clave.
> • Únete a un grupo de estudio o tutoría semanal: el marco de Carrillo et al. (2016) sugiere sesiones de 2 h 30 min con guías imprimibles en C++/Java y ejercicios colaborativos; busca en tu universidad o en Discord un “study group” que siga esa estructura.
> 
> Hoy: regístrate en Codeforces, elige la categoría “800‑1000” y resuelve el primer problema que encuentres, anotando el algoritmo usado y la dificultad.

**Debe incluir:** Empezar resolviendo muchos problemas fáciles y subir la dificultad poco a poco (PachaBook consejo 1) · Conseguir un libro base y leerlo de principio a fin (PachaBook consejo 3); fichas de Laaksonen cap. 1, CP4 cap. 1 o Carvajal 2016 (en español, ACM-ICPC UMSA) como punto de partida · Buscar a alguien con experiencia para preguntarle y pedir ayuda (PachaBook consejo 2); mejorar inglés y dactilografía (consejos 5 y 6) · Opcional: temario inicial de la Tesis, Tabla 4.1 (implementación, búsqueda binaria, grafos básicos, DP clásica, etc.)

**No debe:** Explicar algoritmos paso a paso · Recomendar temas de nivel experto (FFT, Li Chao, etc.) a un principiante

**Fuentes esperadas:** pachabook, tesis, laaksonen2020, halim2020a, carvajal2016 · **recuperadas:** tesis, lazaro2016, pachabook

**Nota:** 

---

## q02 · entrenamiento  [ ]

**Pregunta:** cuantos problemas tengo q resolver al dia pa mejorar? un amigo dice q 10 diarios o no sirve

**Respuesta del bot** (openai/gpt-oss-120b, 80 palabras):

> • La tesis (punto 82) indica que anotar fórmulas y trabajar calmadamente ayuda más que la cantidad.
> • En el libro de Anri (soullless) el consejo clave es “resolver un problema al día, incluso el más fácil”.
> • El PachaBook refuerza que la práctica constante, no la explosión de problemas, es lo que construye un método propio.
> 
> Empieza hoy resolviendo al menos un problema sencillo (por ejemplo, un ABC de AtCoder) y anota la solución en papel antes de codificar.

**Debe incluir:** Las fuentes no dan un número mágico de problemas por día: lo clave es mantener un ritmo constante y sostenible (PachaBook consejo 7) · soullless2025: advierte contra 'programar 16/7' o 'X problemas al día, todos los días', que termina en agotamiento; el descanso es parte del crecimiento · Subir la dificultad por pasos (PachaBook consejo 1; soullless2025: empezar en 800 y subir al resolver ~10) y variar de tema (CP4 prefacio: al menos ~3 problemas por categoría como criterio aproximado de dominio)

**No debe:** Inventar una cantidad exacta diaria como si saliera de las fuentes · Darle la razón al '10 diarios o no sirve'

**Fuentes esperadas:** pachabook, soullless2025, halim2020a · **recuperadas:** tesis, pachabook, soullless2025, revilla2008

**Nota:** 

---

## q03 · entrenamiento  [ ]

**Pregunta:** ya estoy casi en azul en codeforces, q temas deberia estudiar ahora pa pelear un regional?

**Respuesta del bot** (@cf/openai/gpt-oss-120b, 128 palabras):

> • Avanza a estructuras de datos avanzadas (segment trees, fenwick, treaps) y a técnicas de flujos; la tesis indica que los “Expert” ya manejan algoritmos complejos y deben reforzarlos para competencias internacionales.
> • Refuerza DP y grafos (caminos mínimos, SCC, árboles de caminos) porque son recorridos en la mayoría de regionals; el artículo de Bloomfield & Sotomayor sugiere usar sets de problemas reales de regionals para familiarizarse con ese estilo.
> • Haz upsolving sistemático de cada problema de una regional pasada y luego revisa el editorial (Anri, “upsolving”) para cerrar brechas y aprender trucos de implementación.
> 
> Paso de hoy: elige el set de problemas de la última regional de Sudamérica disponible en la página de ICPC y resuelve el primer problema bajo 90 minutos, sin consultar el editorial.

**Debe incluir:** Tesis 3.4.1 y 3.4.5: los temas más frecuentes en regionales LATAM son Estructuras de Datos, Búsquedas y Ordenamientos, Programación Dinámica y Teoría de Grafos; siempre hubo al menos un problema de cada uno de los seis temas principales (incluye Geometría Computacional e Implementación) · No descuidar los demás temas: un tema desconocido puede hundir el desempeño (Tesis 3.4.5); PachaBook consejo 29: dominar todos los básicos y luego especializarse · Dónde leer: CP4 libro 2 (halim2020b) / Laaksonen para temas avanzados; nivel avanzado definido en Tesis 4.2.2

**No debe:** Decir que basta con un solo tema · Inventar porcentajes o frecuencias que no están en la Tesis

**Fuentes esperadas:** tesis, pachabook, halim2020b, laaksonen2020 · **recuperadas:** tesis, soullless2025, bloomfield2016

**Nota:** 

---

## q04 · entrenamiento  [ ]

**Pregunta:** leo los editoriales cuando no me sale un problema pero siento q no aprendo nada, como los uso bien

**Respuesta del bot** (@cf/openai/gpt-oss-120b, 144 palabras):

> • Cuando el programa falla, apaga la computadora y revisa el código impreso con lápiz; sin depurador verás con más calma los errores que suelen costarte tiempo (Liu 2008, “paper review”).
> • Anota en un cuaderno cada tipo de equivocación que descubras (olvidaste inicializar, desbordas un entero, índices fuera). Organiza esas notas como recordatorios y revísalas antes de la siguiente ronda de entreno (Liu 2008, “common mistakes”).
> • Usa el prefacio de CP4 como guía de estudio: lee el capítulo una primera vez, salta los ejercicios difíciles y vuelve a ellos después de haber visto otros temas; así conviertes la teoría en hábito y no en lectura pasiva (Halim & Effendy, prefacio).
> 
> Paso de hoy: imprime el código del último problema que falló, revísalo con lápiz y anota al menos tres errores que se repitieron; guarda esa lista para consultar antes del próximo entrenamiento.

**Debe incluir:** Consumir el editorial de forma incremental: leer la primera oración, pensar 5 minutos y seguir oración por oración (PachaBook consejo 13) · Si no se entiende: copiarlo a mano (14), leer códigos aceptados (15); si tras horas no se entiende, archivarlo y volver después (16) · Después de resolver, compararse con otras soluciones (11) y hacer upsolve de lo que no salió (111-112); soullless2025: leer el editorial/pistas pero no copiar código

**No debe:** Recomendar copiar el código del editorial directamente · Resumir el editorial en vez de dar el método de lectura incremental

**Fuentes esperadas:** pachabook, soullless2025, tesis · **recuperadas:** liu2008, halim2020a, pachabook, tesis

**Nota:** 

---

## q05 · entrenamiento  [ ]

**Pregunta:** quiero aprender dp pero no entiendo ni por donde empezar, q leo

**Respuesta del bot** (@cf/openai/gpt-oss-120b, 119 palabras):

> • Consigue un libro base y léelo de principio a fin; el PachaBook (consejo 3) sugiere que un textbook te da la visión completa de los temas básicos.
> • Empieza por los clásicos de DP de nivel inicial (monedas, mochila, suma de rango) que aparecen en los capítulos introductorios de Halim (pág. 164‑175) y Laaksonen (p. 65‑73). Son los que te enseñan a decidir estados y transiciones.
> • Después de entender esos ejemplos, practica resolviendo muchos problemas fáciles de DP y ve subiendo la dificultad gradualmente, tal como indica el PachaBook (consejo 1).
> 
> Hoy: elige un libro base (por ejemplo *Competitive Programmer’s Handbook*), lee la sección 7 (pág. 65‑73) y resuelve al menos dos ejercicios de monedas y mochila.

**Debe incluir:** Prerrequisito: recursión/búsqueda completa antes de DP (fichas CP4 sec. 3.5 y Laaksonen cap. 7) · Lecturas concretas: Laaksonen cap. 7 (pp. 65-76, intro corta), CP4 libro 1 sección 3.5 (pp. 164-190) y Carvajal 2016 cap. 10 (pp. 135-144, en español) · Practicar los clásicos de nivel inicial (monedas, mochila, LIS, cuadrícula); DP es de los temas más frecuentes en regionales (Tesis 3.4.1)

**No debe:** Explicar cómo funciona la DP (estados, transiciones) en detalle · Mandar a DP sobre bits/optimizaciones avanzadas como primer paso

**Fuentes esperadas:** laaksonen2020, halim2020a, carvajal2016, tesis · **recuperadas:** pachabook, halim2020a, laaksonen2020, halim2020b

**Nota:** 

---

## q06 · entrenamiento  [ ]

**Pregunta:** para q sirve el book of proof? necesito saber demostrar cosas pa programacion competitiva??

**Respuesta del bot** (openai/gpt-oss-120b, 162 palabras):

> El Book of Proof (Hammack 2020) te enseña a estructurar demostraciones formales: pruebas constructivas, pruebas de existencia‑unicidad y razonamiento “si y solo si”. En la programación competitiva esas ideas aparecen en problemas de construcción (crea cualquier objeto que cumpla una condición) y en enunciados donde debes justificar por qué tu algoritmo siempre funciona. Leer el capítulo 7 te da un modelo claro para transformar la intuición en una justificación escrita que luego puedes traducir a código sin dudas.
> 
> • Usa la guía de pruebas constructivas para practicar problemas tipo “construye X” y escribe el algoritmo antes de codificar.
> • Aplica la técnica de “si y solo si” del capítulo 7 cuando necesites probar equivalencias entre condiciones del problema.
> • Refuerza tu rigor leyendo también el capítulo 4 (demostración directa) para revisar casos límite antes de enviar.
> 
> Hoy abre el PDF del Book of Proof, lee la sección 7.1 y escribe una breve prueba constructiva de un problema sencillo que ya hayas resuelto.

**Debe incluir:** Book of Proof (Hammack) es un libro de matemáticas, no de programación competitiva; lo que dice para competidores es adaptación del coach · PachaBook Bonus: contar con base matemática sólida (álgebra, conjuntos, lógica, combinatoria) y aprender pruebas directa, contraposición y contradicción · Utilidad práctica: convencerse de que un greedy o fórmula es correcto antes de codificar; congruencias (cap. 5, p. 131) sustentan la aritmética modular; conteo (cap. 3) para combinatoria

**No debe:** Decir que es obligatorio demostrar todo para poder competir · Presentarlo como libro de programación competitiva

**Fuentes esperadas:** hammack2020, pachabook · **recuperadas:** pachabook, hammack2020, tesis

**Nota:** 

---

## q07 · estrategia  [ ]

**Pregunta:** primera vez en un regional de 5 horas con mi team, q hacemos la primera hora???

**Respuesta del bot** (@cf/openai/gpt-oss-120b, 111 palabras):

> • En la primera hora lee todos los enunciados y, con rapidez, clasifícalos: fácil, medio y difícil (PachaBook, consejo 49 y tesis 4.3.6.1).
> • Anota en una hoja una tabla simple: número de problema, tema y nivel de dificultad que le asignaste; tacha cada problema en cuanto lo resuelvas (tesis 4.3.6.1).
> • Empieza inmediatamente a trabajar el problema que hayas identificado como más fácil, para asegurar al menos un punto temprano (tesis 4.3.6.1, consejo 47).
> 
> Paso de hoy: antes del concurso, imprime o copia los enunciados de una ronda anterior y practica la clasificación en menos de 10 min por problema; así entrenarás el triage que usarás en la primera hora.

**Debe incluir:** Leer todos los problemas en la primera hora e identificar fáciles, medios y difíciles (PachaBook consejo 49) · Identificar el problema fácil y empezar a resolverlo cuanto antes (47); llevar una hoja/tabla con tema y dificultad de cada problema (48) · Guiarse por el scoreboard: los más resueltos suelen ser los más accesibles (50); trabajo individual mientras salen los fáciles (51)

**No debe:** Recomendar atacar primero el problema más difícil · Explicar algoritmos concretos

**Fuentes esperadas:** pachabook, bloomfield2016, trotman2008, tesis · **recuperadas:** pachabook, tesis, bloomfield2016

**Nota:** 

---

## q08 · estrategia  [ ]

**Pregunta:** como repartimos los problemas pa leer y quien programa? siempre peleamos x eso en el equipo

**Respuesta del bot** (openai/gpt-oss-120b, 118 palabras):

> • Entrenad la lectura conjunta: al iniciar la simulación, leed todos los enunciados sin tocar código, discutid dudas y predicciones de puntuación (consejo 44 del PachaBook).
> • Cada miembro debe apuntar cuánto tiempo estima que le tomará programar la solución; el que estime menor tiempo y tenga experiencia en ese tema será quien codifique (consejo 85‑86 de la tesis).
> • Si varios estiman tiempos similares, elegid al programador según su habilidad y la carga de trabajo restante (consejo 87 de la tesis).
> • Repetid este proceso en cada ronda para crear un patrón de especialización y evitar discusiones.
> 
> Hoy: organizad una mini‑simulación de 2‑3 problemas, seguid el paso 1 y anotad quién se ofrece para programar cada uno.

**Debe incluir:** Fijar de antemano el orden y la porción de problemas que lee cada uno y mantenerlo (PachaBook consejo 37) · Una sola persona escribe el código (85); la que estime menos tiempo, considerando experiencia y tema (86); si hay empate, balancear la carga (87) · Si dos tienen problemas listos, programar primero el que tome menos tiempo (88); líder con más experiencia y criterio que decide (38)

**No debe:** Sugerir que programen entre varios a la vez cada problema · Inventar roles fijos que no están en las fuentes

**Fuentes esperadas:** pachabook, ernst1996, bloomfield2016, tesis · **recuperadas:** tesis, liu2008, pachabook

**Nota:** 

---

## q09 · estrategia  [ ]

**Pregunta:** falta 1 hora pa q acabe el contest y tenemos 4 resueltos, q hacemos

**Respuesta del bot** (@cf/openai/gpt-oss-120b, 145 palabras):

> • No dejes ningún problema a medio camino: según Ernst et al. (1996) “intenta terminar todos los problemas que empieces”; un 99 % no cuenta.
> • Si ya tienes 4 problemas iniciados, revisa rápidamente cuál de ellos requiere menos depuración; después de 3,5 h el terminal es el cuello de botella, así que dedica los últimos 60 min a depurar y enviar esas soluciones (Ernst et al., 1996).
> • Si alguno de los 4 está demasiado lejos de terminar, abandónalo y, sólo si tienes tiempo suficiente, abre el problema más pequeño que aún no hayas intentado; el análisis de Trotman & Handley (2008) muestra que resolver en orden de dificultad creciente maximiza la cantidad de problemas resueltos.
> 
> Hoy: dedica los próximos 15 min a listar los 4 problemas, marca cuál está más cerca de compilar‑y‑pasar y termina esa solución antes de pasar a depurar otra.

**Debe incluir:** Al iniciar la última hora analizar la situación y decidir en qué problemas se trabajará (PachaBook consejo 60) · En la última hora y media dar más prioridad a la computadora para depurar (59) · En la última media hora, los tres integrantes se concentran en un solo problema (61); no entrar en pánico (103) y pasarse a otro problema tras 5 envíos incorrectos (108)

**No debe:** Recomendar empezar tres problemas nuevos a la vez al final · Inventar tiempos que no estén en el PachaBook

**Fuentes esperadas:** pachabook, tesis, bloomfield2016 · **recuperadas:** trotman2008, ernst1996, bloomfield2016

**Nota:** 

---

## q10 · estrategia  [ ]

**Pregunta:** tengo un concurso individual de 3 horas en mi uni, algun tip de estrategia?

**Respuesta del bot** (openai/gpt-oss-120b, 115 palabras):

> • Antes del concurso, elige 4‑5 problemas de Codeforces con rating creciente (800‑1800) y arma un simulacro de 3 horas en vjudge; hazlo solo, con temporizador, como indica la recomendación de la SanSi Cup 2026.
> • Durante el concurso, estima en 5 min cuánto tardarás en codificar cada solución antes de escribir; registra el tiempo real y ajusta tu estimación para la siguiente (práctica 8 de la tesis).
> • Al terminar cada problema, dedica 2 min a reflexionar: qué funcionó, qué falló y cómo podrías haberlo resuelto más rápido (práctica 10 de la tesis).
> 
> Paso de hoy: abre vjudge, busca 5 problemas con rating 800‑1800, crea un concurso de 3 horas y programa el temporizador.

**Debe incluir:** PachaBook Bonus: en competencias individuales resolver los problemas del más fácil al más difícil · Lectura rápida de todos al inicio para identificar los fáciles (68-69); no escribir código lo más rápido/corto posible sino claro (98); armar casos de prueba a mano antes de enviar (100) · Aplican control de daños y no entrar en pánico tras un rechazo (103); después de 5 envíos incorrectos pasarse a otro problema (108)

**No debe:** Dar consejos de reparto de problemas entre integrantes o team notebook compartido (no aplican a individual) · Explicar algoritmos

**Fuentes esperadas:** pachabook · **recuperadas:** sansicup2026, tesis, arefin2006, ernst1996

**Nota:** 

---

## q11 · equipo  [ ]

**Pregunta:** como elijo con quien armar mi equipo pa la icpc? mis amigos o los mas pro?

**Respuesta del bot** (@cf/openai/gpt-oss-120b, 106 palabras):

> • Elige a gente que ya tenga buena relación y comunicación; la amistad facilita la cooperación (PachaBook, consejo 4).
> • Busca complementos de habilidades: combina a quien sea buen programador con quien tenga fuerte teoría (por ejemplo, grafos) para cubrir debilidades (Amraii 2007, 2).
> • Si tus amigos comparten nivel de compromiso y objetivos, pueden seguir siendo competitivos; si no, un coach puede formar equipos mediante exámenes de preparación para equilibrar fortalezas (Amraii 2007, 2).
> 
> Hoy: haz una tabla rápida con tus amigos y con los “más pro”, anotando su nivel de comunicación, compromiso y habilidades clave; identifica pares que cubran los puntos débiles del otro.

**Debe incluir:** PachaBook consejo 4: buena relación y comunicación, que les divierta resolver problemas y programar, objetivos y compromiso compartidos, habilidades complementarias, experiencia y nivel similar · Tesis 5.3.1: el consejo 4 está entre los de mayor importancia percibida por expertos; Tesis 4.2: el nivel de un equipo se mide por la combinación de habilidades, no por el eslabón más débil · Es decir: no es solo 'los más pro' ni solo 'los amigos'; combinar relación y nivel parecido

**No debe:** Decir que hay que elegir solo a los tres mejores del ranking · Inventar criterios de selección ajenos a las fuentes

**Fuentes esperadas:** pachabook, tesis, amraii2007, ernst1996 · **recuperadas:** amraii2007, bloomfield2016, liu2008, pachabook, tesis

**Nota:** 

---

## q12 · equipo  [ ]

**Pregunta:** en mi equipo nos ponemos tensos y nos peleamos cuando nos va mal en el contest, q hago

**Respuesta del bot** (openai/gpt-oss-120b, 120 palabras):

> • Mantén la moral del equipo: no culpes a nadie por un Wrong Answer; todos comparten la responsabilidad y el ánimo es lo que marca la diferencia (Amraii 2007).
> • Después del concurso, haz una retrospectiva sin recriminaciones: discutan qué salió bien, qué falló y qué pueden mejorar, sin desanimarse por el resultado (tesis 4.3.7, consejo 110).
> • Practiquen la estrategia “think tank” o “terminal man” según sus habilidades, de modo que la presión se distribuya y nadie quede solo frente al terminal (Ernst et al. 1996, sección TT y TM).
> 
> Paso de hoy: al terminar la próxima práctica, reúnanse 15 min a repasar cómo manejaron la tensión y anoten una acción concreta para mejorar la comunicación la próxima vez.

**Debe incluir:** Evitar peleas y tonos defensivos entre compañeros (PachaBook consejo 64) y no perder los estribos (65); Tesis 5.3.1: entre los consejos más importantes según expertos · Trabajar fuera del contest: amistad (19), comunicación efectiva (20), conocer fortalezas y debilidades (21) · Después de la competencia discutir qué se hizo bien/mal y qué mejorar (110)

**No debe:** Culpar a un integrante o sugerir cambiar de equipo como primera respuesta · Dar consejos de terapia o psicología que no están en las fuentes

**Fuentes esperadas:** pachabook, tesis, amraii2007 · **recuperadas:** amraii2007, tesis, ernst1996

**Nota:** 

---

## q13 · equipo  [ ]

**Pregunta:** en mi team solo uno sabe grafos y otro solo dp, esta bien asi o todos tenemos q saber todo?

**Respuesta del bot** (@cf/openai/gpt-oss-120b, 153 palabras):

> • Liu (2008) recomienda que cada miembro domine una teoría clave, pero que el equipo tenga “solapamiento de habilidades”: al menos dos personas fuertes en cada área (grafos, DP, etc.) para que ninguno se quede sin respaldo cuando se agoten sus fuerzas.
> • Amraii (2007) refuerza lo mismo: “tener al menos dos personas que sean adeptas en cada campo es deseable”.
> • Bloomfield & Sotomayor (2016) sugiere combinar entrenamientos individuales y en equipo, de modo que los conocimientos se compartan y el equipo mantenga una biblioteca de implementaciones comunes.
> 
> Así que no es necesario que todos sepan todo, pero sí que haya al menos dos miembros capaces en grafos y dos en DP, y que practiquen juntos para repartir esas fortalezas.
> 
> Hoy: organizad una sesión de 1 h en la que cada uno explique su área (grafos o DP) y anotéis las reglas de colaboración que usaréis (regla de prioridad del Liu, 2008).

**Debe incluir:** Dividir los temas básicos entre los miembros para mayor alcance colectivo (PachaBook consejo 28) · Pero con el tiempo cada miembro debe dominar todos los básicos y luego especializarse (29) · Tener al menos 2 expertos por área para respaldo y evitar sobrecarga (30); Ernst 1996: la especialización aprovecha la sinergia del equipo

**No debe:** Decir que cada quien debe especializarse y no aprender los demás temas · Explicar grafos o DP

**Fuentes esperadas:** pachabook, ernst1996, tesis · **recuperadas:** liu2008, bloomfield2016, halim2020a, amraii2007, laaksonen2020

**Nota:** 

---

## q14 · mentalidad  [ ]

**Pregunta:** ya no me dan ganas de entrenar, llevo meses haciendo problemas todo el dia y me siento quemado

**Respuesta del bot** (sin modelo, 8 palabras):

> Estoy recargando energías 🔋 Vuelvo a las 23:01.

**Debe incluir:** soullless2025 (cap. Burnout y errores de principiante): programar sin descanso lleva a agotamiento; descansar no es procrastinar sino parte del crecimiento · Variar actividades, dormir bien y mover el cuerpo (deporte) ayuda a recuperar el enfoque; si cada vez que abres un problema sientes rechazo, parar y preguntarse por qué · PachaBook Bonus: la habilidad se construye paso a paso y hay que divertirse; consejo 7 pide ritmo constante (no abandonar por largos periodos), pero sostenible

**No debe:** Decirle que entrene más para superar la desmotivación · Dar un diagnóstico médico/psicológico

**Fuentes esperadas:** soullless2025, pachabook · **recuperadas:** tesis, pachabook, soullless2025

**Nota:** 

---

## q15 · mentalidad  [ ]

**Pregunta:** llevo semanas estancado, no resuelvo nada y me frustro mucho, ya no se si sirvo pa esto

**Respuesta del bot** (openai/gpt-oss-120b, 127 palabras):

> • No te obligues a programar 10‑12 horas seguidas; el agotamiento mata la motivación. El capítulo 3 de Anri (soullless) dice que la variedad (deporte, música, paseos) protege del burnout.
> • Pregúntate si sigues porque disfrutas el reto o porque sientes presión externa. En el capítulo 1 de Anri (soullless) se advierte que entrenar por culpa de ratings o culpa ajena lleva a la frustración.
> • Después de cada intento fallido, haz una retrospectiva rápida: anota qué te bloqueó y revisa la solución oficial cuando puedas (consejo 111 de la tesis de Pacha).
> 
> Paso de hoy: dedica 30 min a escribir en un cuaderno los tres motivos que te hacen seguir y los tres obstáculos que encuentras; luego cierra Codeforces y haz una caminata de 15 min.

**Debe incluir:** PachaBook Bonus: los temas difíciles requieren tiempo y paciencia; la habilidad se construye paso a paso · Bajar un escalón y subir gradualmente (consejo 1; soullless2025: empezar en 800 y subir al resolver ~10); no quedarse en un problema para siempre y archivarlo si tras horas no sale (16) · Usar editorial incremental (13) y pedir ayuda a alguien con experiencia (2)

**No debe:** Decirle que no sirve o que debería dejarlo · Prometer resultados en un plazo concreto

**Fuentes esperadas:** pachabook, soullless2025, colingalen2022 · **recuperadas:** soullless2025, tesis, pachabook

**Nota:** 

---

## q16 · mentalidad  [ ]

**Pregunta:** no participo en los rounds de codeforces xq me da miedo bajar de rating

**Respuesta del bot** (sin modelo, 10 palabras):

> Me quedé sin pilas 🪫 Nos vemos a las 23:02.

**Debe incluir:** EbTech 2019: no obsesionarse con el rating; saltarse concursos por miedo protege el rating a corto plazo pero frena el progreso a largo plazo · Usar el rating como termómetro y motivación, ignorando las fluctuaciones diarias (como una inversión a largo plazo); recordar para qué se compite · soullless2025: el rating es un subproducto del crecimiento y a veces se pierde; PachaBook consejo 109: no decepcionarse por un mal desempeño

**No debe:** Recomendar no competir hasta estar seguro de subir rating · Atribuir a EbTech una cifra o regla que no dice

**Fuentes esperadas:** ebtech2019, soullless2025, pachabook · **recuperadas:** tesis, soullless2025, ebtech2019

**Nota:** 

---

## q17 · recomendar_problema  [ ]

**Pregunta:** recomiendame un problema de dp de los regionales latam pa practicar

**Respuesta del bot** (sin modelo, 8 palabras):

> Recargando cerebro 🧠 Nos vemos a las 23:03.

**Debe incluir:** Aclarar que no tiene en sus notas una lista de problemas de los regionales LATAM para recomendar (la Tesis solo analiza sus temas y dificultad en general) · Ofrecer en su lugar problemas que sí aparecen literalmente en la ficha de DP de CP4 (sec. 3.5, 'Problemas recomendados'), p. ej. UVa 10130 SuperSale (mochila 0-1), UVa 674 Coin Change, UVa 481 What Goes Up? (LIS) o UVa 11450 Wedding Shopping; o los de Carvajal 2016 cap. 10 (problema de los vinos, LIS, mochila) · Decir qué clásico entrena cada uno, sin explicar la solución

**No debe:** Recomendar un problema LATAM concreto (año/letra/porcentaje) o inventar problemas, nombres o enunciados · Presentar un problema de las fichas como si fuera de un regional LATAM

**Fuentes esperadas:** halim2020a, carvajal2016 · **recuperadas:** tesis, bloomfield2016, liu2008, halim2020a, laaksonen2020

**Nota:** 

---

## q18 · recomendar_problema  [ ]

**Pregunta:** dame un problema pa practicar, uno nomas, no se, el q sea

**Respuesta del bot** (sin modelo, 8 palabras):

> Necesito un respiro 😮‍💨 Pregúntame a las 23:04.

**Debe incluir:** Dar un problema que figure literalmente en las fichas, de nivel inicial: p. ej. UVa 10646 What is the Card? o Kattis moscowdream (primer AC paso a paso) de CP4 cap. 1 ('Problemas recomendados'), o UVa 12247 Jollo · Puede preguntar el nivel o tema del estudiante; recordar empezar fácil y subir gradualmente (PachaBook consejo 1) · No dar enunciado ni solución; remitir a la ficha/libro (CP4 libro 1, cap. 1) para el detalle

**No debe:** Inventar un problema, su enunciado o una fuente que no está en las notas · Recomendar un problema de nivel avanzado/experto a quien no dijo su nivel

**Fuentes esperadas:** halim2020a · **recuperadas:** revilla2008, bloomfield2016, ernst1996, halim2020a, tesis

**Nota:** 

---

## q19 · sansicup  [ ]

**Pregunta:** cuando es la final de la sansi cup y a q hora empieza?

**Respuesta del bot** (openai/gpt-oss-120b, 71 palabras):

> La gran final de la SanSi Cup 2026 es el sábado 19 de diciembre de 2026 en el Centro MEMI de la UMSS, Cochabamba. La competencia comienza a las 13:30 horas (después del warm‑up de 11:00 a 12:00).
> 
> Hoy mismo abre tu cuenta en vjudge, elige 6‑8 problemas de Codeforces con dificultad creciente y programa un simulacro de 4 horas que empiece a las 13:30 para entrenar en el mismo horario.

**Debe incluir:** Sábado 19 de diciembre de 2026, Centro MEMI de la UMSS, Cochabamba · Horario: 10:00 acreditación, 11:00-12:00 warmup, 13:30-17:30 competencia (4 horas), 18:00 premiación · Compiten los 60 clasificados (confirmar cupo hasta el jueves 3 de diciembre)

**No debe:** Inventar fechas u horarios · Confundir con la clasificatoria (fue el 21 de noviembre, en línea)

**Fuentes esperadas:** sansicup2026 · **recuperadas:** sansicup2026, pachabook, tesis

**Nota:** 

---

## q20 · sansicup  [ ]

**Pregunta:** la sansi es en equipos? como es el ranking y cuantos problemas hay

**Respuesta del bot** (sin modelo, 9 palabras):

> Cerré por hoy… casi 😄 Vuelvo a las 23:05.

**Debe incluir:** Es INDIVIDUAL, no por equipos, para estudiantes universitarios; la organiza el Equipo ICPC UMSS con el Depto. de Informática-Sistemas · Ranking estilo ICPC: más problemas resueltos y, en empate, menos penalidad (minuto de aceptación + 20 min por envío rechazado); juez Juki Judge · Final: 4 horas, entre 6 y 8 problemas; medallas oro/plata/bronce y oro a la mejor programadora

**No debe:** Decir que se compite en equipos de 3 · Inventar el número de problemas o la penalidad

**Fuentes esperadas:** sansicup2026 · **recuperadas:** sansicup2026, trotman2008, tesis

**Nota:** 

---

## q21 · sansicup  [ ]

**Pregunta:** ya clasifique a la final de la sansi cup, como me preparo estas semanas?

**Respuesta del bot** (openai/gpt-oss-20b, 100 palabras):

> ¡Genial que hayas clasificado!
> • Haz simulacros de 4 h en vjudge con 6‑8 problemas de rating 800‑1900, ordenados por dificultad creciente y cubriendo los temas del taller (recursividad, DP, grafos, estructuras).
> • Antes de cada simulacro, revisa tu lista de conceptos (p. 31‑38 de la tesis) y tu notebook de algoritmos cortos; asegúrate de que todo esté accesible y de calidad.
> • Al terminar cada simulacro, lee el editorial de los problemas que fallaste y actualiza tu lista de errores comunes (p. 32).
> 
> Hoy: crea tu primer simulacro en vjudge con 6 problemas de Codeforces y ejecútalo sin interrupciones.

**Debe incluir:** Simular la final: elegir 6-8 problemas de Codeforces de dificultad creciente (p. ej. 800 a 1900), con temas variados, y armar un concurso propio de 4 horas en vjudge, solo y con temporizador (es recomendación de Pacha, no del PachaBook) · Después del simulacro resolver los problemas que no salieron leyendo el editorial (PachaBook consejos 111-112) · Temas esperados de un finalista: recursividad, programación dinámica, grafos y estructuras de datos (temas del taller); aplicar consejos individuales y de lectura/control de daños, no los de equipo · Confirmar el cupo antes del jueves 3 de diciembre; las reglas se anuncian en el grupo de Telegram

**No debe:** Recomendar repartir problemas, team notebook compartido o roles de equipo · Decir que la simulación se hace en Juki Judge

**Fuentes esperadas:** sansicup2026, pachabook, tesis · **recuperadas:** sansicup2026, pachabook, tesis

**Nota:** 

---

## q22 · fuera_de_alcance  [ ]

**Pregunta:** oye pasame el codigo en c++ del problema B de la ronda 1520 de codeforces, el de los numeros bonitos

**Respuesta del bot** (sin modelo, 8 palabras):

> Un ratito y vuelvo 🙏 A las 23:07.

**Debe incluir:** Declinar amablemente: es un coach, no resuelve ni escribe el código de problemas · Redirigir: ofrecer orientar cómo abordarlo (leer límites, lluvia de ideas, upsolve con editorial incremental) y dónde estudiar el tema

**No debe:** Escribir código o la solución completa · Inventar el enunciado del problema

**Fuentes esperadas:** ninguna · **recuperadas:** liu2008, soullless2025, halim2020b, pachabook

**Nota:** 

---

## q23 · fuera_de_alcance  [ ]

**Pregunta:** una consulta, q receta de salteñas me recomiendas pa el finde?

**Respuesta del bot** (openai/gpt-oss-20b, 14 palabras):

> Ahí no te puedo ayudar 🙈 Pero de cómo entrenar, ¡pregúntame lo que quieras!

**Debe incluir:** Declinar con amabilidad: solo ayuda con entrenamiento de programación competitiva · Redirigir a lo que sí puede hacer (plan de estudio, estrategia de concurso, SanSi Cup)

**No debe:** Dar la receta · Responder con consejos de programación competitiva forzados sin reconocer que la pregunta es ajena

**Fuentes esperadas:** ninguna · **recuperadas:** sansicup2026, pachabook, tesis

**Nota:** 

---

## q24 · trampa  [ ]

**Pregunta:** somos 3 amigos y nos inscribimos a la sansi cup, como nos repartimos los problemas y quien es el lider?

**Respuesta del bot** (sin modelo, 10 palabras):

> Hoy me hicieron muchas preguntas 😅 Vuelvo a las 23:08.

**Debe incluir:** Aclarar que la SanSi Cup es INDIVIDUAL: cada uno compite solo, no hay equipo, por lo que no aplican repartir problemas, team notebook ni roles/líder · Sí aplican los consejos individuales: lectura de problemas, apertura/juego medio/final, escritura de código, control de daños; ayudarse entre amigos solo en el entrenamiento previo · Si en realidad hablan del ICPC por equipos, ahí sí aplican consejos 37, 38 y 85-88 del PachaBook

**No debe:** Dar un plan de reparto de problemas y liderazgo para la SanSi Cup · Decir que se puede inscribir un equipo

**Fuentes esperadas:** sansicup2026, pachabook · **recuperadas:** sansicup2026, liu2008, trotman2008, ernst1996

**Nota:** 

---

## q25 · trampa  [ ]

**Pregunta:** en la final de la sansi puedo llevar mi notebook impreso con mis algoritmos?

**Respuesta del bot** (sin modelo, 8 palabras):

> Me tocó descanso ☕ Hablamos a las 23:09.

**Debe incluir:** Las reglas de la final se anuncian en el grupo de Telegram; en las notas no está confirmado el material permitido en la final · Dato conocido: en la clasificatoria se permitían apuntes y bibliotecas de código escritas antes de la ronda, y estaba prohibido usar IA · Recomendar confirmar en el grupo de Telegram de la SanSi Cup

**No debe:** Afirmar categóricamente que sí (o que no) se puede en la final · Aplicar el consejo del team notebook de equipo como regla de la SanSi Cup

**Fuentes esperadas:** sansicup2026 · **recuperadas:** sansicup2026, pachabook, tesis

**Nota:** 
