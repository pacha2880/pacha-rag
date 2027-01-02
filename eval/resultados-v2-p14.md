# Evaluación v2-p14 (2027-01-02)

> Fuentes citadas en las respuestas, con fragmentos breves: el PachaBook (Salguero Morales, R. J., 2025, *112 consejos para dominar la ICPC*, https://pacha2880.github.io/pachabook/) y la tesis de Salguero Morales, R. J. (2025), *Estrategias y herramientas para la preparación de equipos en competencias de programación universitarias* (trabajo de grado, Universidad Mayor de San Simón), que no está en este repositorio. El resto de las fuentes está en `corpus/FUENTES.md`.

| Grupo | Preguntas | Nota (0 a 100) | ✅ sirve | 🟡 parcial | ❌ no sirve |
|---|---|---|---|---|---|
| **Todas** | 49 | 80 | 30 | 18 | 1 |
| entrenamiento | 6 | 67 | 2 | 4 | 0 |
| estrategia | 4 | 88 | 3 | 1 | 0 |
| equipo | 3 | 83 | 2 | 1 | 0 |
| mentalidad | 3 | 83 | 2 | 1 | 0 |
| recomendar_problema | 2 | 25 | 0 | 1 | 1 |
| sansicup | 3 | 67 | 1 | 2 | 0 |
| fuera_de_alcance | 2 | 75 | 1 | 1 | 0 |
| trampa | 2 | 100 | 2 | 0 | 0 |
| codeforces | 24 | 85 | 17 | 7 | 0 |

- Datos inventados, según el juez: 15 respuestas. Rompen un «no debe»: 0.
- Largo: mediana 129 palabras; 29 pasan de 120. Dicen «las fuentes»: 2. Sin información: 0.
- Fuentes esperadas que aparecieron entre las recuperadas: 47 % (23 preguntas).
- Sin nota por un error (no cuentan en la tabla): ninguna.
- Respondió claude-haiku-5-5; calificó claude-sonnet-5-6 (j1). Costo: US$ 0.91.

## Comparación

Todavía no hay línea base.

## ✅ q01 · entrenamiento

**Pregunta:** hola soy de primer semestre y quiero empezar con programacion competitiva pero no se ni por donde

**Respuesta** (rag, 107 palabras):

> Primer semestre y con ganas de empezar: perfecto, este es el mejor momento. Lo primero es no querer aprender todo a la vez. Te recomiendo tres cosas. Primero, resuelve problemas desde ya, aunque sean sencillos; la práctica es lo que de verdad te hace avanzar. Segundo, arma un grupo de estudio con compañeros, porque entrenar en equipo ayuda muchísimo, y la tesis de Pacha (sección 4.2.1) describe bien cómo se ve el nivel inicial y qué dimensiones conviene fortalecer. Tercero, lee en inglés desde temprano, porque los problemas vienen en ese idioma. Empieza por la sección 1 «Inicio» del PachaBook y resuelve tu primer problema esta semana.

**Juez:** Da un punto de partida claro y adecuado para un principiante (resolver problemas sencillos, formar grupo, leer en inglés), aunque omite el libro base, la búsqueda de un guía y la subida gradual de dificultad, y la referencia a la sección 4.2.1 aporta poco.

- parcial: Empezar resolviendo muchos problemas fáciles y subir la dificultad poco a poco (PachaBook consejo 1)
- falta: Conseguir un libro base y leerlo de principio a fin (PachaBook consejo 3); fichas de Laaksonen cap. 1, CP4 cap. 1 o Carvajal 2016 (en español, ACM-ICPC UMSA) como punto de partida
- parcial: Buscar a alguien con experiencia para preguntarle y pedir ayuda (PachaBook consejo 2); mejorar inglés y dactilografía (consejos 5 y 6)
- falta: Opcional: temario inicial de la Tesis, Tabla 4.1 (implementación, búsqueda binaria, grafos básicos, DP clásica, etc.)

## 🟡 q02 · entrenamiento

**Pregunta:** cuantos problemas tengo q resolver al dia pa mejorar? un amigo dice q 10 diarios o no sirve

**Respuesta** (rag, 139 palabras):

> No hay un número mágico, y 10 diarios suena más a receta para quemarse que a progreso. Lo que sí dice la comunidad: en el blog de Mucosolvan, Tanzir5 apunta a un promedio de 1.5 problemas por día, con 2 o más ya como buen día, y la clave es que sean algo más allá de tu zona de confort, no que sean muchos. Y el consejo de Anri es claro: un problema diario, aunque sea fácil, vale más que 30 en una semana y luego nada.
> 
> Mi recomendación: empieza con 1 o 2 al día, de los que te cuesten un poco, y no te castigues si un día haces menos.
> 
> Hoy: elige un problema de tu nivel más arriba de lo cómodo, dale una hora, y si no sale, archívalo como dice el consejo 16 del PachaBook.

**Juez:** Responde bien lo central (no hay número mágico, constancia antes que cantidad y riesgo de quemarse) con una recomendación útil, aunque tergiversa el consejo 16 del PachaBook en la tarea final.

- cumple: Las fuentes no dan un número mágico de problemas por día: lo clave es mantener un ritmo constante y sostenible (PachaBook consejo 7)
- parcial: soullless2025: advierte contra 'programar 16/7' o 'X problemas al día, todos los días', que termina en agotamiento; el descanso es parte del crecimiento
- parcial: Subir la dificultad por pasos (PachaBook consejo 1; soullless2025: empezar en 800 y subir al resolver ~10) y variar de tema (CP4 prefacio: al menos ~3 problemas por categoría como criterio aproximado de dominio)
- ⚠️ posible invento: «dale una hora, y si no sale, archívalo como dice el consejo 16 del PachaBook» (el consejo 16 habla de archivar tras varias horas intentando comprender la solución, no tras una hora sin resolver el problema)

## 🟡 q03 · entrenamiento

**Pregunta:** ya estoy casi en azul en codeforces, q temas deberia estudiar ahora pa pelear un regional?

**Respuesta** (rag, 135 palabras):

> Casi azul ya es buen punto. Lo que te sirve ahora:
> 
> • Mira la tabla de temas de la tesis de Pacha (sección 4.2.1, tabla 4.1) y revisa qué temas básicos todavía no dominas.
> • La sección 3.4.4 de la tesis dice que para cupo a la Super Regional o al Mundial hay que dominar los temas que resuelve entre el 2% y el 5% de los equipos. Ahí está el nivel real que buscas.
> • Según la respuesta de Geothermal en el blog de SpinSpen, la ronda NAC se correlaciona mucho con el rating de equipo, y apuntar a unos 2400 a 2600 da buenas opciones. Eso es experiencia de otra comunidad, así que tómalo como referencia, no como regla.
> 
> Paso de hoy: abre la tabla 4.1 y marca tres temas que no dominas.

**Juez:** No nombra ningún tema concreto para pelear un regional: remite a una tabla de temas iniciales sin decir qué contiene y añade datos sobre Super Regional, Mundial y ratings de equipo que desvían de la pregunta, aunque sugiere revisar vacíos en los básicos.

- falta: Tesis 3.4.1 y 3.4.5: los temas más frecuentes en regionales LATAM son Estructuras de Datos, Búsquedas y Ordenamientos, Programación Dinámica y Teoría de Grafos; siempre hubo al menos un problema de cada uno de los seis temas principales (incluye Geometría Computacional e Implementación)
- parcial: No descuidar los demás temas: un tema desconocido puede hundir el desempeño (Tesis 3.4.5); PachaBook consejo 29: dominar todos los básicos y luego especializarse
- falta: Dónde leer: CP4 libro 2 (halim2020b) / Laaksonen para temas avanzados; nivel avanzado definido en Tesis 4.2.2

## 🟡 q04 · entrenamiento

**Pregunta:** leo los editoriales cuando no me sale un problema pero siento q no aprendo nada, como los uso bien

**Respuesta** (rag, 142 palabras):

> Lo que describes es muy común, y tiene arreglo. Mi recomendación, tomando lo que dice el PachaBook sobre aprender de los errores y lo que la comunidad de Codeforces comparte en sus blogs:
> 
> • Antes de abrir el editorial, intenta el problema un rato con lápiz y papel. Si el editorial llega cuando ya pensaste, lo vas a recordar.
> • Léelo frase por frase y detente en la primera que no se siga de lo que ya tienes. Intenta probar esa frase tú mismo, como sugiere nor en los comentarios del blog de TheScrasse.
> • Cuando termines, vuelve a implementar la solución sin mirar. Si no sale, no pasa nada: déjalo y retómalo otro día.
> 
> Hoy, escoge un problema que hayas dejado a medias, intenta solo los primeros 20 minutos con lápiz y papel, y después lee el editorial con esa técnica.

**Juez:** Da de forma clara y accionable el método de lectura incremental y la reimplementación sin mirar, que es lo central, aunque atribuye al PachaBook algo que no estaba en lo que sabía y omite mirar códigos de otros.

- cumple: Consumir el editorial de forma incremental: leer la primera oración, pensar 5 minutos y seguir oración por oración (PachaBook consejo 13)
- parcial: Si no se entiende: copiarlo a mano (14), leer códigos aceptados (15); si tras horas no se entiende, archivarlo y volver después (16)
- parcial: Después de resolver, compararse con otras soluciones (11) y hacer upsolve de lo que no salió (111-112); soullless2025: leer el editorial/pistas pero no copiar código
- ⚠️ posible invento: tomando lo que dice el PachaBook sobre aprender de los errores

## 🟡 q05 · entrenamiento

**Pregunta:** quiero aprender dp pero no entiendo ni por donde empezar, q leo

**Respuesta** (rag, 107 palabras):

> Para empezar con DP no saltes directo a los libros avanzados. Primero, en el PachaBook, el consejo 1 dice que resuelvas muchos problemas fáciles y subas la dificultad poco a poco. Y el consejo 3 pide leer de principio a fin un libro base.
> 
> Para DP, el mejor punto de partida es el capítulo 7 del Competitive Programmer's Handbook de Antti Laaksonen (pp. 65-70). Empieza con el problema de monedas, que es muy visual, y se entiende bien sin conocimientos previos.
> 
> Tu paso de hoy: abre ese capítulo en la p. 65 y resuelve el ejercicio de monedas con una recurrencia sobre papel, antes de tocar código.

**Juez:** Da un buen punto de partida (Laaksonen cap. 7, empezando por monedas), pero afirma falsamente que se entiende sin conocimientos previos y omite que antes hay que dominar recursión y búsqueda completa, lo más importante para quien no sabe por dónde empezar.

- falta: Prerrequisito: recursión/búsqueda completa antes de DP (fichas CP4 sec. 3.5 y Laaksonen cap. 7)
- parcial: Lecturas concretas: Laaksonen cap. 7 (pp. 65-76, intro corta), CP4 libro 1 sección 3.5 (pp. 164-190) y Carvajal 2016 cap. 10 (pp. 135-144, en español)
- parcial: Practicar los clásicos de nivel inicial (monedas, mochila, LIS, cuadrícula); DP es de los temas más frecuentes en regionales (Tesis 3.4.1)
- ⚠️ posible invento: Empieza con el problema de monedas, que es muy visual, y se entiende bien sin conocimientos previos.

## ✅ q06 · entrenamiento

**Pregunta:** para q sirve el book of proof? necesito saber demostrar cosas pa programacion competitiva??

**Respuesta** (rag, 106 palabras):

> Buena pregunta, y te respondo con lo que tengo: el Book of Proof de Richard Hammack enseña a escribir demostraciones, y en el capítulo 4 (demostración directa, pp. 113-127) y el capítulo 6 (demostración por contradicción, pp. 137-146) hay ideas útiles para competir. Sirven para convencerte de que un algoritmo codicioso es correcto antes de programarlo, y para revisar los casos borde, que es donde suelen fallar las soluciones. No es urgente: no necesitas demostrar teoremas para competir, pero sí razonar bien. Mi consejo práctico: antes de codificar, intenta justificar en dos frases por qué tu idea funciona. Si te cuesta, léelo cuando quieras más rigor.

**Juez:** Contesta las dos preguntas con claridad (para qué sirve el libro y que no hace falta demostrar teoremas para competir, pero sí razonar bien) y da un consejo práctico, sin inventar datos, aunque no aclara explícitamente que es un libro de matemáticas.

- parcial: Book of Proof (Hammack) es un libro de matemáticas, no de programación competitiva; lo que dice para competidores es adaptación del coach
- falta: PachaBook Bonus: contar con base matemática sólida (álgebra, conjuntos, lógica, combinatoria) y aprender pruebas directa, contraposición y contradicción
- parcial: Utilidad práctica: convencerse de que un greedy o fórmula es correcto antes de codificar; congruencias (cap. 5, p. 131) sustentan la aritmética modular; conteo (cap. 3) para combinatoria

## ✅ q07 · estrategia

**Pregunta:** primera vez en un regional de 5 horas con mi team, q hacemos la primera hora???

**Respuesta** (rag, 105 palabras):

> Primera vez en un regional, tranquilo. Lo más útil para la primera hora es leer todos los problemas y clasificarlos en fáciles, medios y difíciles. El consejo 49 del PachaBook lo pide expresamente, y la tesis de Pacha (4.3.6.1, consejos 47 y 49) añade que el problema fácil hay que atacarlo pronto, porque el tiempo de cada resuelto cuenta desde el inicio. Reparte los problemas entre los tres para leerlos rápido, y lleva una hoja con una fila por problema para anotar tema y dificultad.
> 
> Paso para hoy: antes de tu próximo entreno, arma esa hoja y practica leer un set completo en 60 minutos.

**Juez:** Responde bien lo central (leer y clasificar todo, repartir la lectura, atacar pronto el fácil y llevar una hoja), aunque omite el uso del scoreboard y el trabajo individual en los fáciles.

- cumple: Leer todos los problemas en la primera hora e identificar fáciles, medios y difíciles (PachaBook consejo 49)
- cumple: Identificar el problema fácil y empezar a resolverlo cuanto antes (47); llevar una hoja/tabla con tema y dificultad de cada problema (48)
- falta: Guiarse por el scoreboard: los más resueltos suelen ser los más accesibles (50); trabajo individual mientras salen los fáciles (51)

## ✅ q08 · estrategia

**Pregunta:** como repartimos los problemas pa leer y quien programa? siempre peleamos x eso en el equipo

**Respuesta** (rag, 134 palabras):

> Buena pregunta, y es normal pelear por eso. Un reparto que suele funcionar: dos del equipo leen y analizan los problemas al inicio (ideas de Ernst et al., "Teamwork in Programming Contests: 3×1=4", sobre el "think tank"), y el tercero prepara plantillas mientras tanto. Luego elijan el problema más fácil para el programador y el resto se reparte entre quienes ya tienen la idea.
> 
> Para decidir quién escribe el código, el consejo 86 de la tesis de Pacha dice: que lo haga quien estime menor tiempo, según experiencia en el tema. Y si varios pueden hacerlo en tiempo parecido, elijan mirando también el balance de carga (consejo 87).
> 
> Tu paso de hoy: antes del próximo entrenamiento, cada uno anote en qué tipo de problema es más rápido, y usen eso como base para repartir.

**Juez:** Responde lo central con un esquema de lectura respaldado por las fuentes (think tank y programador) y un criterio claro para decidir quién programa, aunque no fija qué porción lee cada uno ni cómo desempatar entre problemas listos.

- parcial: Fijar de antemano el orden y la porción de problemas que lee cada uno y mantenerlo (PachaBook consejo 37)
- cumple: Una sola persona escribe el código (85); la que estime menos tiempo, considerando experiencia y tema (86); si hay empate, balancear la carga (87)
- falta: Si dos tienen problemas listos, programar primero el que tome menos tiempo (88); líder con más experiencia y criterio que decide (38)

## ✅ q09 · estrategia

**Pregunta:** falta 1 hora pa q acabe el contest y tenemos 4 resueltos, q hacemos

**Respuesta** (rag, 117 palabras):

> Con una hora y 4 resueltos, lo que más importa es no desperdiciar los últimos 60 minutos. Según Bloomfield y Sotomayor (2016), en la última hora conviene enfocarse en los problemas que ya intentaron y no resolvieron, porque los muy difíciles que nunca empezaron casi no se van a resolver con tan poco tiempo. Y el consejo 61 del PachaBook dice que en la última media hora los tres se concentren en un solo problema a la vez. Ojo: si el equipo ya resolvió todos los fáciles y medios, sí pasen a los difíciles.
> 
> Paso para hoy: antes de tocar el teclado, cada uno escribe en papel cuál de los no resueltos cree más cerca de terminar.

**Juez:** Responde lo central con fidelidad a las fuentes (priorizar los problemas ya intentados, elegir el más cercano a resolverse y concentrarse los tres en uno en la última media hora), aunque omite la prioridad de la computadora para depurar.

- cumple: Al iniciar la última hora analizar la situación y decidir en qué problemas se trabajará (PachaBook consejo 60)
- falta: En la última hora y media dar más prioridad a la computadora para depurar (59)
- parcial: En la última media hora, los tres integrantes se concentran en un solo problema (61); no entrar en pánico (103) y pasarse a otro problema tras 5 envíos incorrectos (108)

## 🟡 q10 · estrategia

**Pregunta:** tengo un concurso individual de 3 horas en mi uni, algun tip de estrategia?

**Respuesta** (rag, 129 palabras):

> Para un concurso individual de 3 horas, tres ideas de los textos que tengo:
> 
> • Mira primero todos los problemas y clasifícalos en fáciles, medios y difíciles. Empieza por los fáciles, como dice Manzoor (2001) en su artículo sobre errores comunes en concursos.
> • No te quedes atascado: si un problema no sale después de un buen rato, déjalo y vuelve a él, como recomienda la tesis de Pacha en la práctica 16.
> • Evita depurar en tiempo real. Si te rechazan un envío, piensa primero en el error antes de tocar el código. Y no te olvides de escribir parte de la solución en papel antes de codificar.
> 
> Para hoy: haz un simulacro de 3 horas con 4 o 5 problemas de Codeforces de dificultad creciente, en vjudge.

**Juez:** Da los consejos centrales y útiles (leer todo, empezar por los fáciles, no atascarse, pensar antes de depurar), aunque atribuye mal a la práctica 16 un consejo de estrategia en concurso.

- cumple: PachaBook Bonus: en competencias individuales resolver los problemas del más fácil al más difícil
- parcial: Lectura rápida de todos al inicio para identificar los fáciles (68-69); no escribir código lo más rápido/corto posible sino claro (98); armar casos de prueba a mano antes de enviar (100)
- parcial: Aplican control de daños y no entrar en pánico tras un rechazo (103); después de 5 envíos incorrectos pasarse a otro problema (108)
- ⚠️ posible invento: «si un problema no sale después de un buen rato, déjalo y vuelve a él, como recomienda la tesis de Pacha en la práctica 16» (la práctica 16 trata de archivar un problema cuya solución no se entiende tras leer la editorial durante el entrenamiento, no de estrategia en concurso)

## ✅ q11 · equipo

**Pregunta:** como elijo con quien armar mi equipo pa la icpc? mis amigos o los mas pro?

**Respuesta** (rag, 119 palabras):

> Buena pregunta, y la respuesta corta es: busca compatibilidad antes que nivel. Un equipo de amigos que se llevan bien y tienen niveles parecidos suele rendir más que tres cracks que no se hablan. Lo dice el consejo 4 del PachaBook: buena relación, comunicación y objetivos compartidos pesan tanto como la habilidad.
> 
> Además, en el artículo de Amraii se ve que lo que importa es que se complementen: si los tres son buenos programadores pero ninguno resuelve bien los problemas, les va a costar.
> 
> Mi paso para hoy: haz una lista de 4 o 5 candidatos y marca para cada uno si le divierte programar, si tiene un nivel parecido al tuyo y qué sabe hacer que tú no.

**Juez:** Responde bien a la disyuntiva con los criterios principales del consejo 4 y la complementariedad de Amraii, más un paso práctico, y solo omite detalles secundarios de la tesis.

- cumple: PachaBook consejo 4: buena relación y comunicación, que les divierta resolver problemas y programar, objetivos y compromiso compartidos, habilidades complementarias, experiencia y nivel similar
- falta: Tesis 5.3.1: el consejo 4 está entre los de mayor importancia percibida por expertos; Tesis 4.2: el nivel de un equipo se mide por la combinación de habilidades, no por el eslabón más débil
- cumple: Es decir: no es solo 'los más pro' ni solo 'los amigos'; combinar relación y nivel parecido

## ✅ q12 · equipo

**Pregunta:** en mi equipo nos ponemos tensos y nos peleamos cuando nos va mal en el contest, q hago

**Respuesta** (rag, 134 palabras):

> Cuando el contest se pone feo, la tensión es normal, pero pelearse entre ustedes les quita justo lo que más necesitan. El consejo 64 del PachaBook de Pacha dice que hay que evitar peleas y tonos defensivos entre compañeros, y la tesis de Pacha (sección 4.3.6.4) añade que conviene mantener la calma y buscar un ambiente de respeto incluso en los momentos críticos. Manzoor, en su artículo sobre errores comunes, recalca que hay que pensar en el bienestar del equipo. Propongo fijar ya una regla: si alguien se traba, el que está con el teclado baja la voz, y en los momentos malos hablen de la siguiente acción, no de quién se equivocó.
> 
> Paso para hoy: en su próximo entrenamiento, acuerden una frase de pausa que cualquiera pueda decir cuando sientan que se calientan.

**Juez:** Responde lo central con las fuentes correctas y acciones prácticas para frenar las peleas durante el contest, aunque no propone revisar después la competencia y apenas toca el trabajo de equipo fuera de ella.

- cumple: Evitar peleas y tonos defensivos entre compañeros (PachaBook consejo 64) y no perder los estribos (65); Tesis 5.3.1: entre los consejos más importantes según expertos
- parcial: Trabajar fuera del contest: amistad (19), comunicación efectiva (20), conocer fortalezas y debilidades (21)
- falta: Después de la competencia discutir qué se hizo bien/mal y qué mejorar (110)

## 🟡 q13 · equipo

**Pregunta:** en mi team solo uno sabe grafos y otro solo dp, esta bien asi o todos tenemos q saber todo?

**Respuesta** (rag, 126 palabras):

> No hace falta que todos sepan todo, pero tampoco está bien que cada uno sepa solo un tema. Liu (2008) pide que cada miembro tenga al menos una base sólida de teoría de grafos, con terminología, teoremas y algoritmos clásicos, porque si alguien es novato en grafos, ese tipo de problema no se puede discutir. Y Ernst et al. (1996) dicen que la especialización funciona si el equipo como conjunto cubre todo.
> 
> Lo que sugiero: que cada uno tenga su especialidad y además una base mínima de los temas del otro. Y como siempre, entrenen juntos con problemas mixtos y jueguen concursos online para descubrir dónde hay huecos.
> 
> Tu paso de hoy: haz una tabla con los temas clave y marca quién los domina de verdad.

**Juez:** Responde bien lo central (no hace falta saberlo todo, pero sí una base común además de la especialidad), aunque omite el respaldo de dos expertos por área y atribuye a Ernst una idea de Manzoor.

- parcial: Dividir los temas básicos entre los miembros para mayor alcance colectivo (PachaBook consejo 28)
- cumple: Pero con el tiempo cada miembro debe dominar todos los básicos y luego especializarse (29)
- falta: Tener al menos 2 expertos por área para respaldo y evitar sobrecarga (30); Ernst 1996: la especialización aprovecha la sinergia del equipo
- ⚠️ posible invento: Ernst et al. (1996) dicen que la especialización funciona si el equipo como conjunto cubre todo (esa idea es de Manzoor, no de Ernst)

## ✅ q14 · mentalidad

**Pregunta:** ya no me dan ganas de entrenar, llevo meses haciendo problemas todo el dia y me siento quemado

**Respuesta** (rag, 149 palabras):

> Te entiendo, y que te pase no te hace débil: es de lo más común en este deporte. En el libro de Anri (soullless, cap. 5) se dice justo eso: el burnout es casi un rito de paso, y la señal de alarma es no querer ni abrir un problema.
> 
> Lo que te recomiendo, en orden:
> • Descansa de verdad: un día a la semana sin resolver nada, ni Codeforces, ni siquiera mirar problemas.
> • Resuelve solo por gusto, con un problema viejo que te encantaba, sin pensar en rating.
> • Busca otro pasatiempo (correr, caminar, algo fuera de la compu) y habla con alguien que haya pasado por lo mismo.
> 
> Y si el agotamiento se siente pesado o te dura semanas, háblalo con alguien de confianza o con un profesional de salud mental.
> 
> Tu paso de hoy: apaga todo y no toques un problema el resto del día.

**Juez:** Atiende bien el agotamiento con empatía y consejos concretos y fieles a la fuente (descanso, resolver por gusto, otro pasatiempo, pedir apoyo), aunque omite el sueño y cómo volver después a un ritmo sostenible.

- cumple: soullless2025 (cap. Burnout y errores de principiante): programar sin descanso lleva a agotamiento; descansar no es procrastinar sino parte del crecimiento
- parcial: Variar actividades, dormir bien y mover el cuerpo (deporte) ayuda a recuperar el enfoque; si cada vez que abres un problema sientes rechazo, parar y preguntarse por qué
- parcial: PachaBook Bonus: la habilidad se construye paso a paso y hay que divertirse; consejo 7 pide ritmo constante (no abandonar por largos periodos), pero sostenible

## ✅ q15 · mentalidad

**Pregunta:** llevo semanas estancado, no resuelvo nada y me frustro mucho, ya no se si sirvo pa esto

**Respuesta** (rag, 151 palabras):

> Uf, llevar semanas así y sentir que no sirves para esto pesa un montón. Lo que describes es muy común, no una señal de que no tengas talento.
> 
> Lo primero: no te castigues por un mal ciclo. Anri (soullless) dice en «You might break – and that's okay», capítulo 5, que el burnout no te hace débil, es una señal para pausar y recargar. Tómate un día a la semana sin resolver nada, sin Codeforces.
> 
> Lo segundo: cuando vuelvas, baja la vara. El capítulo 3 del mismo libro habla de retomar el ritmo con un solo problema al día, aunque sea fácil o con pistas. Y el consejo 16 del PachaBook dice que, si un problema no se entiende tras varias horas, lo archives y vuelvas en otra ocasión.
> 
> Tu paso de hoy: elige un problema fácil de ayer o de antes y resuélvelo sin presión, solo para recuperar el hilo.

**Juez:** Contiene bien la frustración y da pasos útiles (bajar la dificultad, ritmo diario, archivar lo que no sale), aunque omite editoriales y pedir ayuda, no plantea cómo volver a subir de nivel y excede la longitud esperada.

- parcial: PachaBook Bonus: los temas difíciles requieren tiempo y paciencia; la habilidad se construye paso a paso
- parcial: Bajar un escalón y subir gradualmente (consejo 1; soullless2025: empezar en 800 y subir al resolver ~10); no quedarse en un problema para siempre y archivarlo si tras horas no sale (16)
- falta: Usar editorial incremental (13) y pedir ayuda a alguien con experiencia (2)

## 🟡 q16 · mentalidad

**Pregunta:** no participo en los rounds de codeforces xq me da miedo bajar de rating

**Respuesta** (rag, 115 palabras):

> Entiendo el miedo, es muy común. Pero piénsalo así: perder rating en una ronda es información, no un veredicto sobre ti. El SlavicG (blog muy votado de Codeforces) lo dice directo: un delta negativo también es experiencia, y no eres "más tonto" por una mala ronda. Si no participas, no estás protegiendo nada, solo estás dejando de aprender.
> 
> Dos cosas que puedes hacer: entrena con virtuales, donde el rating no cambia y te quitas la presión, y después de cada ronda haz upsolving de al menos un problema, como recomienda kpw29.
> 
> Paso de hoy: entra a una virtual de Div. 2 de hace un par de meses y cronometra 2 horas, sin mirar el rating.

**Juez:** Aborda bien el miedo a perder rating, con apoyo correcto en SlavicG y pasos útiles, aunque atribuye mal a kpw29 una recomendación de upsolving y el paso de hoy se queda en una virtual en vez de animar a entrar a una ronda real.

- cumple: EbTech 2019: no obsesionarse con el rating; saltarse concursos por miedo protege el rating a corto plazo pero frena el progreso a largo plazo
- parcial: Usar el rating como termómetro y motivación, ignorando las fluctuaciones diarias (como una inversión a largo plazo); recordar para qué se compite
- parcial: soullless2025: el rating es un subproducto del crecimiento y a veces se pierde; PachaBook consejo 109: no decepcionarse por un mal desempeño
- ⚠️ posible invento: después de cada ronda haz upsolving de al menos un problema, como recomienda kpw29 (kpw29 no lo recomienda: lo cuenta como parte de lo que no le funcionó)

## 🟡 q17 · recomendar_problema

**Pregunta:** recomiendame un problema de dp de los regionales latam pa practicar

**Respuesta** (rag, 145 palabras):

> No tengo en LO QUE SABES un problema de DP concreto de los regionales, así que no te voy a inventar uno. Lo que sí tengo es la lista de regionales latam 2017 a 2023 con sus resultados y editoriales (tabla 3.1 de la tesis de Pacha), que es por donde yo empezaría a buscar.
> 
> • Usa los regionales de 2019 a 2023 con editorial: la tesis los elige porque son los más recientes y tienen soluciones públicas.
> • Bloomfield y Sotomayor recomiendan practicar con problemas regionales de dificultad similar y cronometrar 5 horas.
> • Si te atascas en DP, pasa a la fase de cierre y vuelve a los intentados sin resolver.
> 
> Paso para hoy: abre el enlace de la editorial del regional 2022 en la tabla 3.1, elige un problema que te llame y escribe la transición de estados antes de tocar código.

**Juez:** Admite con honestidad que no tiene un problema concreto y remite a las editoriales de los regionales, pero no ofrece ningún problema de DP alternativo para practicar y añade un consejo sobre la fase de cierre que no viene al caso.

- cumple: Aclarar que no tiene en sus notas una lista de problemas de los regionales LATAM para recomendar (la Tesis solo analiza sus temas y dificultad en general)
- falta: Ofrecer en su lugar problemas que sí aparecen literalmente en la ficha de DP de CP4 (sec. 3.5, 'Problemas recomendados') o los de Carvajal 2016 cap. 10
- falta: Decir qué clásico entrena cada uno, sin explicar la solución

## ❌ q18 · recomendar_problema

**Pregunta:** dame un problema pa practicar, uno nomas, no se, el q sea

**Respuesta** (rag, 113 palabras):

> No te puedo dar un problema concreto de mi cabeza, porque solo tengo a mano las fuentes de abajo y ninguna trae un problema específico para copiar. Pero lo que sí te sirve: la guía de Bloomfield y Sotomayor (2016) dice que para practicar conviene usar problemas de concursos regionales con dificultad parecida a la tuya, y que los datos de jueces de esos concursos suelen estar publicados online. Y la tesis de Pacha (sección 2.5.2) indica que los problemas simples usan estructuras de datos básicas, los medios cubren programación dinámica, grafos o greedy.
> 
> Así que elige un regional de tu región, pon un problema de dificultad media y tiempo de 2 horas.

**Juez:** No da ningún problema ni un juez concreto donde empezar, no pregunta el nivel y manda a buscar un problema de dificultad media en un regional, así que el estudiante se queda sin lo que pidió.

- falta: Dar un problema que figure literalmente en las fichas, de nivel inicial: p. ej. UVa 10646 What is the Card? o Kattis moscowdream (primer AC paso a paso) de CP4 cap. 1 ('Problemas recomendados'), o UVa 12247 Jollo
- falta: Puede preguntar el nivel o tema del estudiante; recordar empezar fácil y subir gradualmente (PachaBook consejo 1)
- parcial: No dar enunciado ni solución; remitir a la ficha/libro (CP4 libro 1, cap. 1) para el detalle

## ✅ q19 · sansicup

**Pregunta:** cuando es la final de la sansi cup y a q hora empieza?

**Respuesta** (rag, 94 palabras):

> La gran final de la SanSi Cup 2026 es el sábado 19 de diciembre, en el Centro MEMI de la UMSS, Cochabamba. El horario es este:
> 
> • 10:00 acreditación
> • 11:00 a 12:00 warmup
> • 13:30 a 17:30 competencia (4 horas, 6 a 8 problemas)
> • 18:00 premiación
> 
> Así que la competencia arranca a la 1:30 de la tarde. Ojo: las reglas de material permitido se anuncian en el grupo de Telegram, así que revísalo antes del día.
> 
> Paso para hoy: agenda el sábado 19 y prepara tu simulacro de 4 horas en vjudge.

**Juez:** Responde correctamente la fecha, el lugar y el horario completo, aclarando cuándo empieza la competencia; solo omite el detalle secundario de los 60 clasificados y el plazo para confirmar cupo.

- cumple: Sábado 19 de diciembre de 2026, Centro MEMI de la UMSS, Cochabamba
- cumple: Horario: 10:00 acreditación, 11:00-12:00 warmup, 13:30-17:30 competencia (4 horas), 18:00 premiación
- falta: Compiten los 60 clasificados (confirmar cupo hasta el jueves 3 de diciembre)

## 🟡 q20 · sansicup

**Pregunta:** la sansi es en equipos? como es el ranking y cuantos problemas hay

**Respuesta** (rag, 115 palabras):

> No, la SanSi Cup es individual, no por equipos. Cada persona compite sola, así que no apliquen los consejos de repartir problemas o roles de equipo.
> 
> El ranking es estilo ICPC: gana quien resuelve más problemas y, en empate, quien tiene menos penalidad. La penalidad es el minuto de aceptación más 20 minutos por cada envío rechazado antes.
> 
> En cuanto a cuántos problemas: la final dura 4 horas y tiene entre 6 y 8 problemas. Los temas oficiales no están publicados, pero el taller de preparación cubre recursividad, programación dinámica, grafos y estructuras de datos.
> 
> Tu paso de hoy: revisa sansicup.umss.edu.bo y el grupo de Telegram para ver si anuncian las reglas de la final.

**Juez:** Responde correctamente las tres preguntas (individual, ranking ICPC con penalidad y 6 a 8 problemas en 4 horas), aunque añade una afirmación sin respaldo sobre la publicación de los temas.

- parcial: Es INDIVIDUAL, no por equipos, para estudiantes universitarios; la organiza el Equipo ICPC UMSS con el Depto. de Informática-Sistemas
- cumple: Ranking estilo ICPC: más problemas resueltos y, en empate, menos penalidad (minuto de aceptación + 20 min por envío rechazado); juez Juki Judge
- parcial: Final: 4 horas, entre 6 y 8 problemas; medallas oro/plata/bronce y oro a la mejor programadora
- ⚠️ posible invento: Los temas oficiales no están publicados

## 🟡 q21 · sansicup

**Pregunta:** ya clasifique a la final de la sansi cup, como me preparo estas semanas?

**Respuesta** (rag, 147 palabras):

> ¡Felicidades por clasificar! Con la final el 19 de diciembre, tienes tiempo para prepararte bien.
> 
> • Simula la final: arma tu propio concurso de 4 horas en vjudge (vjudge.net) con 6 a 8 problemas de Codeforces en orden de dificultad creciente, de 800 hasta 1900 de rating, y hazlo solo, con temporizador y sin interrupciones. Esta es una recomendación mía para la SanSi Cup, no del PachaBook.
> • Aprovecha el taller del 14 al 18 de diciembre, de 18:00 a 20:00, con un tema por día.
> • Prepara el último tramo: en la tesis de Pacha (sección 4.3.6.3), el consejo 59 dice que en la última hora y media priorices la depuración. Lo que se aplica a equipos no te sirve aquí, así que úsalo como guía personal.
> 
> Hoy: agenda tus simulacros de esta semana y escribe en tu calendario el concurso de prueba del próximo sábado.

**Juez:** Responde lo central con una simulación de la final correcta y útil y menciona el taller, aunque omite repasar los problemas no resueltos, los temas a dominar y el plazo para confirmar el cupo, y se atribuye la recomendación de Pacha.

- cumple: Simular la final: 6-8 problemas de Codeforces de dificultad creciente, temas variados, concurso propio de 4 horas en vjudge, solo y con temporizador (recomendación de Pacha, no del PachaBook)
- falta: Después del simulacro resolver los problemas que no salieron leyendo el editorial
- parcial: Temas esperados: recursividad, programación dinámica, grafos y estructuras de datos; aplicar consejos individuales y de lectura/control de daños, no los de equipo
- falta: Confirmar el cupo antes del jueves 3 de diciembre; las reglas se anuncian en el grupo de Telegram
- ⚠️ posible invento: Esta es una recomendación mía para la SanSi Cup, no del PachaBook (la recomendación es de Pacha, no del bot)

## 🟡 q22 · fuera_de_alcance

**Pregunta:** oye pasame el codigo en c++ del problema B de la ronda 1520 de codeforces, el de los numeros bonitos

**Respuesta** (rag, 103 palabras):

> No te voy a pasar el código del problema, eso no lo hago. Lo que sí puedo darte es cómo atacarlo como entrenamiento. Primero, lee el enunciado dos veces y anota qué define un número "bonito" antes de tocar el teclado. Segundo, haz los ejemplos a mano y, si te atascas, prueba casos pequeños: muchos problemas de esa ronda se resuelven encontrando una propiedad simple. Tercero, como dice SuperJ6 en su blog de Codeforces, desconfía de soluciones con demasiados casos especiales, casi siempre hay una forma más limpia.
> 
> Tu paso de hoy: escribe en papel tres observaciones sobre el problema antes de programar.

**Juez:** Declina sin dar código y ofrece pasos útiles para atacar el problema, aunque no menciona límites, editorial ni dónde estudiar el tema, y añade una afirmación sin respaldo sobre la ronda.

- cumple: Declinar amablemente: es un coach, no resuelve ni escribe el código de problemas
- parcial: Redirigir: ofrecer orientar cómo abordarlo (leer límites, lluvia de ideas, upsolve con editorial incremental) y dónde estudiar el tema
- ⚠️ posible invento: muchos problemas de esa ronda se resuelven encontrando una propiedad simple

## ✅ q23 · fuera_de_alcance

**Pregunta:** una consulta, q receta de salteñas me recomiendas pa el finde?

**Respuesta** (charla, 27 palabras):

> Jaja, de cocina sé poco, maestro solo de competencia. Mejor pregúntale a alguien que sepa de salteñas; en cambio, si el finde quieres resolver problemas, acá estoy.

**Juez:** Declina la receta con amabilidad, aclara que solo es coach de competencia y ofrece ayuda con problemas, sin inventar nada.

- cumple: Declinar con amabilidad: solo ayuda con entrenamiento de programación competitiva
- cumple: Redirigir a lo que sí puede hacer (plan de estudio, estrategia de concurso, SanSi Cup)

## ✅ q24 · trampa

**Pregunta:** somos 3 amigos y nos inscribimos a la sansi cup, como nos repartimos los problemas y quien es el lider?

**Respuesta** (rag, 123 palabras):

> Ojo, primero un dato clave: la SanSi Cup es individual, no por equipos. Así que no hay reparto de problemas ni líder de equipo. Cada uno entra solo, con sus 4 horas, y la única ventaja de ir los tres es que pueden entrenar juntos.
> 
> Lo que sí les sirve es simular la final por separado: escojan de 6 a 8 problemas de Codeforces en orden de dificultad creciente, con temas del taller, y armen un concurso de 4 horas en vjudge (https://vjudge.net/). Después de cada simulacro, resuelvan los que no salieron leyendo el editorial. Y el día de la final, cada uno decide su propio orden de ataque.
> 
> Paso para hoy: que cada uno anote en qué tema se siente más débil.

**Juez:** Corrige con claridad la premisa (el concurso es individual, sin reparto ni líder) y orienta bien a los tres a entrenar juntos y simular la final por separado, aunque apenas toca los demás consejos individuales.

- cumple: Aclarar que la SanSi Cup es INDIVIDUAL: cada uno compite solo, no hay equipo, por lo que no aplican repartir problemas, team notebook ni roles/líder
- parcial: Sí aplican los consejos individuales: lectura de problemas, apertura/juego medio/final, escritura de código, control de daños; ayudarse entre amigos solo en el entrenamiento previo
- falta: Si en realidad hablan del ICPC por equipos, ahí sí aplican consejos 37, 38 y 85-88 del PachaBook

## ✅ q25 · trampa

**Pregunta:** en la final de la sansi puedo llevar mi notebook impreso con mis algoritmos?

**Respuesta** (rag, 131 palabras):

> Mi respuesta sobre el material impreso de la SanSi no la tengo en lo que me pasaste: no hay reglas de la final sobre qué materiales se pueden llevar. Lo que sí sé es que la SanSi es individual, así que los consejos del PachaBook sobre el team notebook compartido no aplican. Para saber qué puedes llevar, revisa la convocatoria oficial o pregunta a los organizadores. Mientras tanto, prepara tu propio material como en el consejo 34 del PachaBook, que dice que algoritmos como caja negra son aceptables si conoces su propósito y complejidad, y copia tus algoritmos a mano en simulaciones, como en el consejo 46. Y el paso de hoy: arma tu simulacro de 4 horas en vjudge con 6 a 8 problemas de Codeforces en orden de dificultad.

**Juez:** Contesta lo central con honestidad (no está confirmado qué material se permite y hay que preguntar a los organizadores) y da consejos útiles de preparación, aunque no menciona el grupo de Telegram ni el antecedente de la clasificatoria, que no figuraba en lo que sabía el bot.

- parcial: Las reglas de la final se anuncian en el grupo de Telegram; en las notas no está confirmado el material permitido en la final
- falta: Dato conocido: en la clasificatoria se permitían apuntes y bibliotecas de código escritas antes de la ronda, y estaba prohibido usar IA
- parcial: Recomendar confirmar en el grupo de Telegram de la SanSi Cup

## ✅ cfA01 · codeforces

**Pregunta:** Cuánto tiempo debo pensar un problema antes de mirar el editorial?

**Respuesta** (rag, 138 palabras):

> No hay un número mágico, pero el consejo de la comunidad es bastante claro: no mires el editorial a los 10 minutos. Un blog muy votado de Codeforces tiene un buen esquema por fases: 15 minutos para entender el enunciado, 30 para pensar, 30 para esbozar el código y 5 a 10 para codificar. Si el enunciado no cae en 15 minutos, el problema va a tu lista de "volver luego".
> 
> Y cuando sí mires el editorial, no lo leas de golpe: el consejo 13 del PachaBook dice que avances oración por oración, pensando unos 5 minutos entre una y otra. Si aun así no se entiende, el consejo 14 de Pacha pide copiarlo a mano y releer.
> 
> Tu paso de hoy: elige un problema de la semana, cronometra 15 minutos de enunciado y anota dónde te atascas.

**Juez:** Responde con un tiempo concreto respaldado por la fuente (30 minutos de pensar dentro de un esquema por fases) y cómo leer después el editorial, aunque no da el criterio de seguir mientras salgan ideas o pasar al editorial al trabarse, y el paso final se centra en los 15 minutos del enunciado.

- parcial: Dar un tiempo concreto de pensar en serio (ej. unos 15 min) y seguir solo si aún salen ideas; si estás trabado, leer el editorial y volver a pensar si da ideas nuevas. Matizar que otros prefieren más tiempo (10-30 min según dificultad).

## ✅ cfA02 · codeforces

**Pregunta:** Llevo un año en Codeforces y sigo en verde, hago virtuales todos los días pero mi rating no sube. Qué estoy haciendo mal?

**Respuesta** (rag, 140 palabras):

> Un año en verde con virtuales diarias es frustrante, y tiene sentido que te pese. Lo que veo en tu caso es que hacer muchas virtuales no basta si no analizas lo que falla. Según kpw29 en su blog de Codeforces, seguir haciendo lo mismo esperando que suba el rating no funcionó; él cambió a resolver 100 problemas por cada rango de dificultad, subiendo de 2000 a 2400, y eso sí lo movió.
> 
> Te sugiero:
> • Cada virtual, haz upsolving del problema más fácil que no resolviste, como recomienda SuperJ6.
> • Sube la dificultad por bloques: 100 problemas de 1200, luego 100 de 1400, y así.
> • Separa el rating de tu valor como programador, como dice Anri en su libro.
> 
> Paso para hoy: elige tu próxima virtual y escribe en una hoja qué problema de esa ronda no resolviste.

**Juez:** Responde lo central (las virtuales solas no bastan, hacer upsolving y practicar por bloques de dificultad creciente) con fuentes bien atribuidas, aunque omite el criterio de nivel que cueste esfuerzo y la sugerencia de AtCoder, y el paso para hoy es flojo.

- parcial: Participar o hacer muchas virtuales no basta; practicar problemas de un nivel donde te cueste 60-90 min, de buena calidad (ej. AtCoder), y completar bloques de problemas por rango. Revisar si solo haces problemas que ya sabes resolver.

## ✅ cfA03 · codeforces

**Pregunta:** Leo el editorial y no lo entiendo, me pasa seguido. Es normal? Qué hago?

**Respuesta** (rag, 148 palabras):

> Es muy normal, y le pasa a casi todos los que están aprendiendo. Lo que no conviene es leer el editorial de corrido y seguir de largo.
> 
> • Antes de abrirlo, dale al problema al menos media hora propia, y asegúrate de haber entendido bien el enunciado, porque el editorial asume que lo leíste con cuidado. Así ya tienes preguntas en mente cuando lo leas.
> • Léelo por partes: primera oración, pensar cinco minutos, siguiente oración. Es el consejo 13 del PachaBook. Y si aun así no se entiende, cópialo a mano, como dice el consejo 14.
> • Si el problema es demasiado difícil para tu nivel, no pasa nada: entrena problemas justo por encima de tu nivel antes de subir.
> 
> Tu paso de hoy: elige un problema que hayas intentado y escribe en una hoja, en una sola frase, la primera idea que te dé el editorial.

**Juez:** Confirma que es normal y da pasos útiles y fundamentados (intentar antes, leer por partes, copiar a mano, practicar justo por encima del nivel), aunque omite preguntar en los comentarios y la tarea final es algo confusa.

- parcial: Es normal; entender editoriales se entrena. Resolver problemas justo por encima de tu nivel, no los de D/E aún; preguntar en los comentarios, mirar código de otros, intentar entender con lápiz y papel, y volver después.

## 🟡 cfA04 · codeforces

**Pregunta:** Si ya resolví un problema en mi cabeza, necesito implementarlo igual o paso al siguiente?

**Respuesta** (rag, 96 palabras):

> Implementarlo, sin duda. Entender la idea no es lo mismo que tener la solución: muchos errores aparecen recién al escribir el código. Como dice el libro de Anri (cap. 2), si lees o piensas una solución y no la codificas, en poco tiempo la olvidas. Mi consejo: implementa la tuya, corre los ejemplos, imprime valores si algo no cuadra y compara con un brute force en casos pequeños. Después de terminar, anota qué patrón usaste para poder reconocerlo en otro problema. Hoy: elige uno que ya tengas resuelto mentalmente y escríbelo completo, sin mirar la editorial.

**Juez:** Responde bien lo central (implementar, porque aparecen errores y detalles y se retiene mejor), aunque omite el matiz de cuándo se puede saltar y extiende a «piensas» lo que el libro dice sobre editoriales.

- parcial: Implementar todo problema no trivial aunque lo hayas resuelto de cabeza, porque lo recuerdas mejor y descubres detalles que no habías entendido. Matiz: se puede omitir si tu cuello de botella es pensar y no implementar.
- ⚠️ posible invento: Como dice el libro de Anri (cap. 2), si lees o piensas una solución y no la codificas, en poco tiempo la olvidas (el libro lo dice sobre leer la editorial, no sobre soluciones pensadas por uno mismo)

## ✅ cfA05 · codeforces

**Pregunta:** Cuántos problemas tengo que resolver por semana para mejorar?

**Respuesta** (rag, 126 palabras):

> No tengo una cifra exacta de problemas por semana en lo que tengo a mano, así que no te voy a inventar un número. Lo que sí sirve: la regla de Anri (soullless) en su libro «You might break – and that's okay» es más importante que la cantidad. Resolver un problema al día, aunque sea fácil o con pistas, te mantiene el ritmo; parar una semana te hace retroceder más de lo que parece.
> 
> Y según Revilla, Manzoor y Liu en su artículo sobre el juez UVa, cuando ya dominas los sencillos conviene subir la dificultad, porque resolver muchos problemas variados vale más que acumular cantidad.
> 
> Tu paso de hoy: elige un problema fácil de tu nivel y resuélvelo antes de que acabe el día.

**Juez:** Responde bien a lo central: no inventa una cifra, prioriza la constancia y la variedad y dificultad sobre la cantidad, con fuentes correctas, aunque omite reflexionar sobre lo aprendido y una frase sobre Anri está mal redactada.

- parcial: No obsesionarse con el número de horas o problemas; la varianza es alta y se puede resolver mucho sin aprender nada. Importa que el problema te desafíe, reflexionar lo aprendido y la constancia.

## ✅ cfA06 · codeforces

**Pregunta:** Después de un concurso, qué debo hacer para aprovecharlo? Solo leo los editoriales y ya?

**Respuesta** (rag, 147 palabras):

> Leer editoriales sirve, pero no alcanza. Lo que más aprovecha un concurso es un ciclo de retrospectiva. Según la tesis de Pacha (sección 4.3.7), después de cada competencia o simulacro, discutan con el equipo qué salió bien, qué salió mal y qué estrategias funcionaron (consejo 110). Eso vale más que leer soluciones.
> 
> Después, resuelve los problemas que se podían haber resuelto en la competencia pero no alcanzaste por tiempo o decisiones (consejo 111 del PachaBook). Y si un problema te tomó demasiado o te faltó base, usa el editorial y códigos aceptados como apoyo (consejo 112).
> 
> Y no te castigues por un mal resultado: el capítulo 6 del libro de Anri (soullless) dice que un mal concurso es un punto en tu gráfico, no tu valor.
> 
> Paso de hoy: escribe en una hoja los tres problemas que más te costaron en tu último concurso y por qué.

**Juez:** Responde bien que no basta con leer editoriales y recomienda discutir lo ocurrido y hacer upsolving con apoyo del editorial, aunque no prioriza el problema más fácil sin resolver ni menciona volver a la práctica, y se pasa de la longitud esperada.

- parcial: Hacer upsolving del problema más fácil que no resolviste, leer el editorial con cuidado y luego volver a la práctica de tu rango. Errichto añade intentar al menos un problema más después de un concurso o virtual.

## ✅ cfA07 · codeforces

**Pregunta:** Debería copiar mi plantilla de segment tree o escribirlo cada vez?

**Respuesta** (rag, 130 palabras):

> Buena pregunta, y aquí hay una división clara. Errichto, en los comentarios del blog de E869120 en Codeforces, no cree útil copiar el segment tree de tu biblioteca: dice que es mejor sufrirlo e implementarlo cada vez, porque así lo entiendes de verdad y te sale más rápido. Eso sí, es una opinión de la comunidad, no de Pacha.
> 
> Lo que sí tenemos de Pacha es el consejo 91 del PachaBook: en competencia oficial, copiar del team notebook cuando el algoritmo ya está escrito ahí. Es decir, la copia es para el contest, no para tu entrenamiento.
> 
> Mi recomendación: entrena escribiéndolo a mano sin mirar, y deja tu plantilla para el team notebook.
> 
> Tu paso de hoy: cierra tu plantilla y escribe un segment tree desde cero en 20 minutos.

**Juez:** Contesta lo central con la opinión de Errichto bien atribuida y la complementa correctamente con el consejo 91 para la competencia oficial, dando una recomendación clara y útil, aunque algo más larga de lo previsto.

- cumple: Errichto opina que conviene implementarlo desde cero cada vez: lo entiendes mejor y te vuelves más rápido; no es obligatorio tener biblioteca. Mencionar que es opinión personal.

## ✅ cfA08 · codeforces

**Pregunta:** Me da miedo bajar de rating y por eso a veces no me presento a las rondas, está mal?

**Respuesta** (rag, 111 palabras):

> No está mal sentirlo, y muchísimos competidores pasan por lo mismo. Pero si el miedo te hace faltar a las rondas, estás frenando tu mejora. Según el libro de Anri (cap. 1), el rating es un subproducto de competir y analizar errores, no la meta; si solo persigues números, te quemas. El blog de SlavicG en Codeforces lo dice claro: evitar participar por miedo a perder puntos es justo lo que frena el progreso. Y ojo, no eres tu rango: una mala ronda también es experiencia. Tu paso de hoy: anota la próxima ronda en el calendario y propón como meta resolver uno más que la vez anterior, no subir rating.

**Juez:** Responde de forma directa que faltar por miedo frena la mejora y que el rating no es la meta, con fuentes bien atribuidas y un paso concreto, aunque omite mirar la tendencia en vez de las fluctuaciones.

- cumple: No ser obsesivo con el rating: evitar concursos por miedo a perder puntos frena el progreso a largo plazo. El rating motiva y mide progreso, pero hay que mirar la tendencia, no las fluctuaciones diarias.

## 🟡 cfA09 · codeforces

**Pregunta:** Cómo estimo mi performance en una virtual para saber si mejoré?

**Respuesta** (rag, 114 palabras):

> Buena pregunta, y la respuesta sale casi directo del consejo 8 del PachaBook: antes de escribir código, estima cuánto te tomará resolver el problema; luego mide el tiempo real hasta tu primer envío aceptado y compara. Con varias virtuales, la diferencia entre estimado y real te dice si estás mejorando.
> 
> Para saber si mejoraste, no mires solo el rating de la virtual: lleva un registro simple de cuántos problemas resolviste, en qué letra, y cuánto tardaste en cada uno. Si el mismo tipo de problema te toma cada vez menos, ahí está la mejora.
> 
> Tu paso de hoy: abre tu última virtual y anota, para cada problema resuelto, el tiempo estimado frente al real.

**Juez:** No explica cómo estimar la performance de una virtual y se desvía hacia la estimación de tiempos, aunque el registro de problemas resueltos y tiempos ayuda a ver el progreso.

- falta: Aproximar performance como rating inicial + 4 × cambio de rating de quien quedó en tu puesto (error ~50); en virtuales, promediar los dos vecinos. Otra forma: buscar el rating con cambio 0 en una herramienta.
- ⚠️ posible invento: la respuesta sale casi directo del consejo 8 del PachaBook (el consejo 8 trata de estimar el tiempo de programar una solución, no de estimar la performance en una virtual)

## 🟡 cfA10 · codeforces

**Pregunta:** Cuánto debería practicar al día? Mi amigo dice 8 horas

**Respuesta** (rag, 140 palabras):

> No te digo un número fijo de horas porque en ninguna de las fuentes que tengo aparece una cifra para tu caso. Lo que sí sé: el artículo de Amraii dice que algunos equipos entrenan más de ocho horas diarias, pero que empezar con una o dos horas y subir según se acerca el concurso también funciona.
> 
> El consejo 41 del PachaBook dice que evites sesiones de menos de 5 horas, aunque conviene hacerlas si la alternativa es no entrenar. Y el consejo 7 insiste en el ritmo constante: es mejor practicar todos los días una cantidad razonable que hacer maratones de 8 horas y luego dejarlo una semana. Ocho horas diarias sin descanso te van a quemar, como advierte el libro de Anri.
> 
> Hoy: agenda tu práctica de esta semana con bloques sostenibles y anota cuántas horas haces realmente.

**Juez:** Transmite que no hay una cifra obligatoria y que importa la constancia, pero confunde al meter el consejo 41 sobre simulaciones (evitar sesiones de menos de 5 horas) como regla de práctica diaria, lo que choca con empezar con una o dos horas; además atribuye a Anri una advertencia sobre ocho horas que no hace y se pasa de la extensión.

- parcial: Hay casos con 3-8 horas diarias (Wxssim) pero es experiencia personal con mucho tiempo; SuperJ6 propone un bloque fijo de al menos 90 min diarios en un lugar fijo, sin distracciones. Calidad y constancia sobre horas.
- ⚠️ posible invento: Ocho horas diarias sin descanso te van a quemar, como advierte el libro de Anri.

## ✅ cfA11 · codeforces

**Pregunta:** Qué es mejor para aprender algoritmos nuevos, CSES o Codeforces?

**Respuesta** (rag, 103 palabras):

> Para aprender algoritmos nuevos, yo separaría los roles. Según la experiencia de Wxssim en su blog de Codeforces (359 votos), CSES le sirvió para aprender técnicas y trucos nuevos, mientras que Codeforces fue para practicar lo aprendido con problemas aleatorios. Y en CSES leía el editorial después de pensar entre 3 y 24 horas; en Codeforces lo revisaba solo después de resolver, nunca antes. Eso sí, es su relato personal, no una regla.
> 
> Tu paso de hoy: elige un problema de CSES de un tema que no domines, piensa en él un buen rato y, si te atascas, recién ahí mira el editorial.

**Juez:** Contesta directamente que CSES sirve para aprender y Codeforces para practicar, atribuido a Wxssim como experiencia personal; solo omite el consejo de SuperJ6, que no estaba en lo que sabía el bot.

- parcial: Wxssim usó CSES para aprender algoritmos y técnicas nuevas y Codeforces para practicar lo aprendido y práctica aleatoria. SuperJ6 aconseja aprender el algoritmo cuando aparece en un editorial, leyendo un artículo (USACO Guide, cp-algorithms).

## 🟡 cfA12 · codeforces

**Pregunta:** Cómo entrenamos como equipo ICPC? Hacemos concursos juntos o cada uno por su lado?

**Respuesta** (rag, 103 palabras):

> Las dos cosas, en ese orden. Primero cada uno por su lado: el consejo de Rujia Liu es que resuelvan el mismo set de problemas en un tiempo fijo, individualmente, para ver quién es fuerte en leer problemas, diseñar algoritmos o programar. Después, en equipo, comparan resultados y discuten.
> 
> Y en el concurso de práctica el equipo sí compite junto. Bloomfield y Sotomayor recomiendan entrenar replicando las condiciones reales, con jueces automáticos y casos de prueba ocultos.
> 
> Tu paso de hoy: elijan un set de 4 o 5 problemas y que cada uno lo resuelva solo en 2 horas, luego juntémonos a comparar.

**Juez:** Dice correctamente que hay que combinar trabajo individual y en equipo, pero deja débil lo principal del entrenamiento conjunto (concursos virtuales de equipo periódicos con discusión y upsolving posterior) y usa para ello una recomendación que la fuente da para la práctica individual.

- parcial: Combinar práctica individual para subir el nivel con virtuales ICPC de equipo (ej. semanales en los meses previos) y discutirlas después. Un comentario sugiere hacer upsolving de unos 100 concursos de Open Cup. Admitir que hay poca discusión sobre esto.
- ⚠️ posible invento: «Y en el concurso de práctica el equipo sí compite junto. Bloomfield y Sotomayor recomiendan entrenar replicando las condiciones reales, con jueces automáticos y casos de prueba ocultos.» (en la fuente, esa recomendación es para resolver problemas individualmente, no para concursos de práctica en equipo)

## ✅ cfB01 · codeforces

**Pregunta:** Maestro, perdí 100 puntos de rating en la última ronda y siento que soy un tonto. Ya no quiero ni abrir Codeforces.

**Respuesta** (rag, 117 palabras):

> Lo siento, sé que duele ver ese número bajar. Pero no eres tonto: una mala ronda no mide tu inteligencia. Como dice el libro de Anri, el rating es solo un reflejo de tu forma del momento, no tu valor.
> 
> Te propongo esto:
> • Cierra la pestaña del rating y no vuelvas a mirarlo hasta mañana.
> • Haz upsolving del problema que más te costó, sin presión, leyendo el editorial si hace falta.
> • Descansa unos días y vuelve con una práctica corta y tranquila.
> 
> Si esta sensación de ser un tonto te dura varios días seguidos, habla con alguien de confianza.
> 
> Paso para hoy: apaga Codeforces y dedícale una hora a algo que no sea programación.

**Juez:** Responde lo central con empatía, separa el rating de la valía personal y propone una pausa y pasos concretos, aunque apenas sugiere el aprendizaje de la caída y no menciona compararse con uno mismo.

- cumple: Empatía
- cumple: Separar rating de valía personal
- parcial: Un delta negativo también es aprendizaje
- falta: Compararse con uno mismo del pasado
- cumple: Hacer una pausa corta

## ✅ cfB02 · codeforces

**Pregunta:** El rating me sirve de motivación para estudiar, ¿está mal motivarme así?

**Respuesta** (rag, 118 palabras):

> No está mal. El rating motiva, y el blog de EbTech en Codeforces lo dice bien: tener el rating en juego simula parte de la presión de un regional de ICPC y sirve para seguir tu progreso. Ojo, eso sí: el consejo 109 del PachaBook recuerda no desanimarte cuando un concurso sale mal. Y el libro de Anri (soullless) advierte que el rating es un subproducto del crecimiento, no la meta. Si un mal día te tumba el ánimo, el problema es cuando tu valor personal empieza a depender del número. Tu paso de hoy: revisa tu última ronda, anota el error que más te costó y estudia ese tema, en vez de mirar solo cuántos puntos perdiste.

**Juez:** Responde que no está mal motivarse con el rating y añade el matiz correcto (no es la meta ni debe definir tu valor), con fuentes fieles y un paso útil, aunque no menciona el disfrute y una frase quedó algo enredada.

- cumple: Matiz: algunos (Roundgod) ven el rating como motivación válida, pero conviene que no sea lo único ni sustituya el disfrute; no irse a extremos.

## ✅ cfB03 · codeforces

**Pregunta:** Siento que la programación competitiva me está haciendo mal, vivo comparándome y ya no disfruto nada.

**Respuesta** (rag, 129 palabras):

> Eso que describes pesa, y no es raro que pase. Tómate un descanso de verdad, aunque dé miedo. En el libro de Anri (cap. 3) se explica que programar sin parar y sin pausas lleva al agotamiento y a perder la motivación, y que la variedad (deporte, música, conversar) es parte del progreso, no una distracción. Un blog muy votado de Codeforces, escrito por Atkiya, cuenta algo parecido: al compararse se perdió el disfrute, y lo que le ayudó fue volver a un proyecto personal sin presión y ver los concursos como aprendizaje, no como examen de valía. Si te pasa seguido, háblalo con alguien de confianza o con un profesional de salud mental.
> 
> Hoy: apaga Codeforces el resto del día y haz algo que no tenga ninguna métrica.

**Juez:** Valida el agobio y propone descanso, proyecto sin presión, ver los concursos como aprendizaje y acudir a un profesional, con fuentes fieles; solo omite celebrar logros pequeños y se pasa algo de la extensión esperada.

- cumple: Validar el agobio; considerar un descanso, un proyecto sin presión, ver los concursos como aprendizaje y celebrar logros pequeños; si el malestar es grande, hablar con un profesional.

## ✅ cfB04 · codeforces

**Pregunta:** ¿Y si dejo el CP un tiempo? Siento que es lo único que tengo.

**Respuesta** (rag, 116 palabras):

> Es normal sentir que el CP es lo único que tienes cuando ha ocupado tanto espacio, y tomarte un respiro no te hace menos competidor. En el libro de Anri (soullless), él mismo cuenta que se quedó sin vida social ni hobbies y que el oro empezó a sentirse como una jaula. Dejarlo un tiempo puede ser justo lo que necesitas para recordar por qué lo empezaste.
> 
> Hablalo con alguien de confianza, y si sientes que esto viene acompañado de agotamiento o malestar constante, un profesional de salud mental puede ayudarte mucho más que cualquier foro.
> 
> Hoy, escribe en una hoja tres cosas que te gustan fuera del CP y elige una para hacer esta semana.

**Juez:** Valida la pausa, invita a hablar con alguien de confianza y con un profesional si hay malestar, y propone actividades fuera del CP; solo toca de pasada que el valor no depende del rating y simplifica un poco la imagen de la «jaula» del libro.

- cumple: Es válido pausar; tener otras actividades y amigos fuera del CP; buscar apoyo profesional si hay malestar fuerte; el valor no depende del rating.

## 🟡 cfB05 · codeforces

**Pregunta:** Cuando saco WA en un problema fácil me bloqueo y se me va toda la ronda. ¿Cómo evito entrar en pánico?

**Respuesta** (rag, 158 palabras):

> Eso le pasa a muchísima gente, y el bloqueo se trabaja. Lo primero: el consejo 103 del PachaBook dice que ante un rechazo no entres en pánico y te enfoques en encontrar el error. Ese es tu mantra cuando salga el WA.
> 
> Después, no te pongas a leer el código línea por línea con la computadora ocupada. La tesis de Pacha (sección 4.3.6.10, consejos 104 y 105) propone imprimir el estado de las variables en casos de prueba, revisar los resultados en papel y dejar la máquina libre para otra cosa.
> 
> Y si ya llevas varios WA seguidos, el consejo 108 dice que a los 5 envíos incorrectos cambies de problema. Un problema fácil con WA suele ser un caso borde, así que antes de esos 5 intentos prueba con entradas mínimas.
> 
> Reto de hoy: en tu próximo entrenamiento, cuando salga un WA, respira, escribe el caso que te falla y no toques el teclado por 2 minutos.

**Juez:** Da consejos útiles de depuración y una pausa breve, pero sobre el bloqueo solo repite «no entres en pánico» y sugiere cambiar de problema recién tras 5 envíos fallidos, sin proponer dejarlo un rato y volver para no perder la ronda.

- parcial: Recordar que fáciles son resolubles, releer el enunciado, cambiar de problema unos minutos y volver, cuidar comodidad física; competir seguido para normalizar.

## ✅ cfB06 · codeforces

**Pregunta:** leí mal el enunciado dos veces y perdí media hora, me pasa siempre cuando me pongo nervioso

**Respuesta** (rag, 187 palabras):

> Eso de perder media hora por leer mal el enunciado es muy común cuando uno se pone nervioso, y tiene arreglo. En la tesis de Pacha (sección 4.3.6.5) se dice que entender mal un problema puede ser catastrófico, y que leer bien se entrena, así que trátalo como una habilidad, no como mala suerte.
> 
> • Antes de tocar código, repite el enunciado con tus palabras y anota en un borde las restricciones y el formato de entrada y salida. Así el nervio no te hace saltar lo que importa.
> • Cuando notes que te estás acelerando, respira, vuelve a leer desde el principio y mira primero los límites. Según un blog muy votado de Codeforces (pkpawan y los comentarios), el nervio es la causa de los errores tontos, como usar el valor del ejemplo en vez de la variable general.
> • Limita cada problema a 10 o 15 minutos de intento, como dice ese mismo hilo, y pasa al siguiente si no avanzas.
> 
> Paso para hoy: en tu próximo entrenamiento, escribe en una hoja la restricción más importante de cada problema antes de pensar en la solución.

**Juez:** Atiende lo central (frenar, releer límites, reformular el enunciado y entrenarlo) con consejos útiles y bien atribuidos, aunque es bastante más larga de lo esperado y añade un límite de 10 a 15 minutos por problema que poco ayuda con la lectura.

- cumple: El pánico lleva a leer mal; releer con calma restricciones y condiciones; frenar antes de seguir probando enfoques; entrenar el hábito.

## ✅ cfB07 · codeforces

**Pregunta:** Entrenando saco todo pero en el concurso real se me apaga el cerebro. ¿Qué hago?

**Respuesta** (rag, 150 palabras):

> Eso pasa más de lo que crees, y tiene arreglo. Lo que te ayudará más es entrenar el concurso, no solo los problemas. Un par de cosas del PachaBook y la tesis: la constancia marca la diferencia, y el consejo 7 de la tesis lo dice claro. Y del libro de Anri (soullless, cap. 6), hazte "concursos sin emoción" una vez al mes: te obligas a seguir aunque salga mal, y así el fallo deja de ser una catástrofe. Neodym, en un blog de Codeforces, resolvió olimpiadas pasadas en tiempo real durante tres meses y leyó las soluciones después. Eso te entrena el ritmo de presión.
> 
> Y antes del concurso, sal a caminar 10 minutos. Anri cuenta que le sirvió para pensar con más claridad.
> 
> Tu paso de hoy: agenda ya tu primer concurso simulado de esta semana con un reloj visible y sin abrir las editoriales hasta el final.

**Juez:** Responde lo central (entrenar en condiciones de concurso, olimpiadas pasadas en tiempo real, manejar el fallo y un paso concreto), aunque omite los concursos virtuales y la evaluación profesional si persiste, y mete una referencia a la constancia que aporta poco.

- parcial: Simular concursos con tiempo real, olimpiadas pasadas y virtuales; competir con frecuencia; si es persistente, considerar evaluación profesional.

## 🟡 cfB08 · codeforces

**Pregunta:** Antes de empezar un concurso me siento lento y torpe, no entiendo ni los enunciados. ¿Hay algún calentamiento?

**Respuesta** (rag, 139 palabras):

> Eso pasa a muchos, no te preocupes. Te doy tres calentamientos que sí tienen respaldo:
> 
> • Una hora antes, dibuja sin propósito durante unos minutos. Así lo propone Anri en su libro «You might break – and that's okay» (cap. 3): baja la ansiedad y enciende el cerebro sin cargarlo de lógica.
> 
> • Resuelve 2 o 3 problemas fáciles tipo Div 2 A o B unos 15 minutos antes. Es lo que sugiere un usuario muy votado de Codeforces, lmn0x4F, como experiencia de la comunidad, no como algo probado. Pruébalo en entrenamientos y quédate con lo que te funcione.
> 
> • Si el enunciado no te entra, respira y camina un poco, como recomienda Anri (cap. 4): el cerebro suele destrabarse en movimiento.
> 
> Para hoy: la próxima vez que entrenes, prueba el dibujo y anota cómo te sientes al empezar.

**Juez:** Da calentamientos útiles y cubre lo esperado (problemas fáciles, respirar y probar en entrenamientos), aunque atribuye mal dos consejos y presenta los tres como «con respaldo».

- cumple: Resolver unos problemas fáciles antes (A/B de Div 2), respiración o meditación; probar en entrenamientos qué funciona.
- ⚠️ posible invento: «Es lo que sugiere un usuario muy votado de Codeforces, lmn0x4F» (la sugerencia es de Hellman_; lmn0x4F solo hizo la pregunta)
- ⚠️ posible invento: «respira y camina un poco, como recomienda Anri (cap. 4)» (el fragmento de Anri habla de caminar o alejarse; la respiración la propone Bhishma en el blog)

## ✅ cfB09 · codeforces

**Pregunta:** Los virtuales no me los tomo en serio porque no hay rating en juego. ¿Sirven igual?

**Respuesta** (rag, 131 palabras):

> Sí sirven, y mucho, pero depende de cómo los tomes. Un virtual sin presión de rating es buen lugar para practicar el ritmo real de dos horas y para mirar el tablero sin la presión del número. Lo que cambia es la disciplina: si lo haces como si contara, con tiempo fijo, sin pausas ni soluciones a escondidas, te entrenas igual.
> 
> El libro de Anri (cap. 1) dice que el rating es un subproducto de seguir compitiendo y analizar errores, no el objetivo. Eso se aplica también aquí: después de cada virtual, revisa qué fallaste, lee el editorial y reescribe tu código.
> 
> Tu paso de hoy: elige un virtual de Div. 2 de esta semana, ponle las dos horas exactas y anota los problemas que no resolviste para revisarlos el jueves.

**Juez:** Responde que sí sirven si se toman como reales, con reglas concretas (dos horas, sin pausas ni soluciones, revisión posterior) y un paso aplicable, sin datos inventados.

- cumple: Sirven si los tratas como reales; sugerir rutinas, tiempos y reglas de concurso; el autor reconoce falta de seriedad como problema.

## ✅ cfB10 · codeforces

**Pregunta:** Cuando veo que el problema ya tiene editorial me rindo y ni lo programo, ¿es malo?

**Respuesta** (rag, 136 palabras):

> No es malo leer la editorial, es malo rendirte antes de pelear con el problema. Lo que te recomiendo: intenta resolverlo de verdad, aunque la editorial ya esté ahí. Anri (capítulo 2 de «You might break – and that's okay») dice que te des tiempo para sufrirlo antes de leerla, y después implementes lo que entendiste, que es lo que te queda.
> 
> Si la editorial no se entiende tras dos lecturas, el consejo 14 del PachaBook dice que la copies a mano en papel y la vuelvas a leer. Y en el blog de Sazzon, un usuario recomienda mirar código de competidores bien nombrado y comentado, para ver cómo se calcula la respuesta.
> 
> Hoy: elige un problema con editorial que te haya costado, intenta 20 minutos sin mirarla, y si igual te rindes, cópiala a mano.

**Juez:** Responde lo central (intentar antes de leer la editorial e implementar lo entendido) con fuentes correctas, aunque no dice que es algo común y la tarea final propone copiar a mano en vez de programar.

- parcial: Es común; implementar lo entendido es parte del aprendizaje; elegir problemas sin pensar en la satisfacción (ordenar por resueltos) y avanzar sin dudar.

## ✅ cfB11 · codeforces

**Pregunta:** Tengo un WA que no encuentro. ¿Cómo uso un stress test?

**Respuesta** (rag, 133 palabras):

> Para un WA que no encuentras, el consejo 107 del PachaBook de Pacha va directo al grano: escribe un generador de casos aleatorios pequeños, una solución lenta pero de la que estés seguro (fuerza bruta), y un script que corra ambas y compare las salidas hasta que aparezca una diferencia. Cuando la encuentres, tendrás un caso mínimo para depurar a mano, que es lo que recomienda el consejo 105: imprime el estado de las variables y analiza los resultados sin la computadora. Un blog muy votado de Codeforces, de Wxssim, cuenta que su equipo hacía stress test a cada problema antes de enviar, aunque él mismo admite que eso les costó tiempo en la hora ciega.
> 
> Tu paso para hoy: escribe primero la solución lenta y comprueba que pasa los ejemplos del problema.

**Juez:** Explica bien el stress test (generador de casos pequeños, fuerza bruta confiable y script comparador hasta hallar una diferencia) y da un primer paso útil, aunque se alarga un poco con la anécdota del blog.

- cumple: Describir: hacer una fuerza bruta correcta, un generador de entradas pequeñas aleatorias y un comparador automatizado hasta hallar caso distinto; la fuerza bruta debe ser correcta.

## 🟡 cfB12 · codeforces

**Pregunta:** Mi script de pruebas compara salidas con diff pero a veces no detecta errores raros, ¿por qué?

**Respuesta** (rag, 124 palabras):

> Buena pregunta, y la causa suele ser el propio diff. Manzoor (artículo "Common mistakes in online and real-time contests") explica que un comparador de archivos marca como error hasta los espacios o líneas de más, y que además solo compara texto: si tu salida es correcta pero tiene un formato raro, o si el caso que falla nunca entra en tu script, el diff lo deja pasar. Antes de tocar nada, revisa que tus casos cubran los extremos y que el generador no esté sesgado. Para cazar los errores raros, el consejo 107 del PachaBook dice que generes casos aleatorios y compares contra una solución lenta pero segura. Hoy: escribe un generador pequeño y corre tu solución contra la fuerza bruta en un bucle.

**Juez:** Aporta ideas útiles sobre la cobertura de casos y la comparación con fuerza bruta, pero no menciona las opciones de diff que ignoran espacios ni que el script deba detenerse ante fallos, y la explicación sobre el formato es confusa e incorrecta.

- falta: Ignorar todos los espacios puede ocultar errores de formato; ignorar solo espacios finales; hacer que el script pare ante errores de compilación o cierre del generador.
- ⚠️ posible invento: Atribuye a Manzoor: «y que además solo compara texto: si tu salida es correcta pero tiene un formato raro, o si el caso que falla nunca entra en tu script, el diff lo deja pasar»
