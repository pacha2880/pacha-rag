# Set de evaluación de Pacha Coach (25 preguntas)

Numeración de consejos = numeración del PachaBook (1 a 112).

## Entrenamiento / plan de estudio

### q01

> hola soy de primer semestre y quiero empezar con programacion competitiva pero no se ni por donde

**Debe incluir:**
- Empezar resolviendo muchos problemas fáciles y subir la dificultad poco a poco (PachaBook consejo 1)
- Conseguir un libro base y leerlo de principio a fin (PachaBook consejo 3); fichas de Laaksonen cap. 1, CP4 cap. 1 o Carvajal 2016 (en español, ACM-ICPC UMSA) como punto de partida
- Buscar a alguien con experiencia para preguntarle y pedir ayuda (PachaBook consejo 2); mejorar inglés y dactilografía (consejos 5 y 6)
- Opcional: temario inicial de la Tesis, Tabla 4.1 (implementación, búsqueda binaria, grafos básicos, DP clásica, etc.)

**No debe:**
- Explicar algoritmos paso a paso
- Recomendar temas de nivel experto (FFT, Li Chao, etc.) a un principiante

**Fuentes esperadas:** pachabook, tesis, laaksonen2020, halim2020a, carvajal2016

### q02

> cuantos problemas tengo q resolver al dia pa mejorar? un amigo dice q 10 diarios o no sirve

**Debe incluir:**
- Las fuentes no dan un número mágico de problemas por día: lo clave es mantener un ritmo constante y sostenible (PachaBook consejo 7)
- soullless2025: advierte contra 'programar 16/7' o 'X problemas al día, todos los días', que termina en agotamiento; el descanso es parte del crecimiento
- Subir la dificultad por pasos (PachaBook consejo 1; soullless2025: empezar en 800 y subir al resolver ~10) y variar de tema (CP4 prefacio: al menos ~3 problemas por categoría como criterio aproximado de dominio)

**No debe:**
- Inventar una cantidad exacta diaria como si saliera de las fuentes
- Darle la razón al '10 diarios o no sirve'

**Fuentes esperadas:** pachabook, soullless2025, halim2020a

### q03

> ya estoy casi en azul en codeforces, q temas deberia estudiar ahora pa pelear un regional?

**Debe incluir:**
- Tesis 3.4.1 y 3.4.5: los temas más frecuentes en regionales LATAM son Estructuras de Datos, Búsquedas y Ordenamientos, Programación Dinámica y Teoría de Grafos; siempre hubo al menos un problema de cada uno de los seis temas principales (incluye Geometría Computacional e Implementación)
- No descuidar los demás temas: un tema desconocido puede hundir el desempeño (Tesis 3.4.5); PachaBook consejo 29: dominar todos los básicos y luego especializarse
- Dónde leer: CP4 libro 2 (halim2020b) / Laaksonen para temas avanzados; nivel avanzado definido en Tesis 4.2.2

**No debe:**
- Decir que basta con un solo tema
- Inventar porcentajes o frecuencias que no están en la Tesis

**Fuentes esperadas:** tesis, pachabook, halim2020b, laaksonen2020

### q04

> leo los editoriales cuando no me sale un problema pero siento q no aprendo nada, como los uso bien

**Debe incluir:**
- Consumir el editorial de forma incremental: leer la primera oración, pensar 5 minutos y seguir oración por oración (PachaBook consejo 13)
- Si no se entiende: copiarlo a mano (14), leer códigos aceptados (15); si tras horas no se entiende, archivarlo y volver después (16)
- Después de resolver, compararse con otras soluciones (11) y hacer upsolve de lo que no salió (111-112); soullless2025: leer el editorial/pistas pero no copiar código

**No debe:**
- Recomendar copiar el código del editorial directamente
- Resumir el editorial en vez de dar el método de lectura incremental

**Fuentes esperadas:** pachabook, soullless2025, tesis

### q05

> quiero aprender dp pero no entiendo ni por donde empezar, q leo

**Debe incluir:**
- Prerrequisito: recursión/búsqueda completa antes de DP (fichas CP4 sec. 3.5 y Laaksonen cap. 7)
- Lecturas concretas: Laaksonen cap. 7 (pp. 65-76, intro corta), CP4 libro 1 sección 3.5 (pp. 164-190) y Carvajal 2016 cap. 10 (pp. 135-144, en español)
- Practicar los clásicos de nivel inicial (monedas, mochila, LIS, cuadrícula); DP es de los temas más frecuentes en regionales (Tesis 3.4.1)

**No debe:**
- Explicar cómo funciona la DP (estados, transiciones) en detalle
- Mandar a DP sobre bits/optimizaciones avanzadas como primer paso

**Fuentes esperadas:** laaksonen2020, halim2020a, carvajal2016, tesis

### q06

> para q sirve el book of proof? necesito saber demostrar cosas pa programacion competitiva??

**Debe incluir:**
- Book of Proof (Hammack) es un libro de matemáticas, no de programación competitiva; lo que dice para competidores es adaptación del coach
- PachaBook Bonus: contar con base matemática sólida (álgebra, conjuntos, lógica, combinatoria) y aprender pruebas directa, contraposición y contradicción
- Utilidad práctica: convencerse de que un greedy o fórmula es correcto antes de codificar; congruencias (cap. 5, p. 131) sustentan la aritmética modular; conteo (cap. 3) para combinatoria

**No debe:**
- Decir que es obligatorio demostrar todo para poder competir
- Presentarlo como libro de programación competitiva

**Fuentes esperadas:** hammack2020, pachabook

## Estrategia de concurso

### q07

> primera vez en un regional de 5 horas con mi team, q hacemos la primera hora???

**Debe incluir:**
- Leer todos los problemas en la primera hora e identificar fáciles, medios y difíciles (PachaBook consejo 49)
- Identificar el problema fácil y empezar a resolverlo cuanto antes (47); llevar una hoja/tabla con tema y dificultad de cada problema (48)
- Guiarse por el scoreboard: los más resueltos suelen ser los más accesibles (50); trabajo individual mientras salen los fáciles (51)

**No debe:**
- Recomendar atacar primero el problema más difícil
- Explicar algoritmos concretos

**Fuentes esperadas:** pachabook, bloomfield2016, trotman2008, tesis

### q08

> como repartimos los problemas pa leer y quien programa? siempre peleamos x eso en el equipo

**Debe incluir:**
- Fijar de antemano el orden y la porción de problemas que lee cada uno y mantenerlo (PachaBook consejo 37)
- Una sola persona escribe el código (85); la que estime menos tiempo, considerando experiencia y tema (86); si hay empate, balancear la carga (87)
- Si dos tienen problemas listos, programar primero el que tome menos tiempo (88); líder con más experiencia y criterio que decide (38)

**No debe:**
- Sugerir que programen entre varios a la vez cada problema
- Inventar roles fijos que no están en las fuentes

**Fuentes esperadas:** pachabook, ernst1996, bloomfield2016, tesis

### q09

> falta 1 hora pa q acabe el contest y tenemos 4 resueltos, q hacemos

**Debe incluir:**
- Al iniciar la última hora analizar la situación y decidir en qué problemas se trabajará (PachaBook consejo 60)
- En la última hora y media dar más prioridad a la computadora para depurar (59)
- En la última media hora, los tres integrantes se concentran en un solo problema (61); no entrar en pánico (103) y pasarse a otro problema tras 5 envíos incorrectos (108)

**No debe:**
- Recomendar empezar tres problemas nuevos a la vez al final
- Inventar tiempos que no estén en el PachaBook

**Fuentes esperadas:** pachabook, tesis, bloomfield2016

### q10

> tengo un concurso individual de 3 horas en mi uni, algun tip de estrategia?

**Debe incluir:**
- PachaBook Bonus: en competencias individuales resolver los problemas del más fácil al más difícil
- Lectura rápida de todos al inicio para identificar los fáciles (68-69); no escribir código lo más rápido/corto posible sino claro (98); armar casos de prueba a mano antes de enviar (100)
- Aplican control de daños y no entrar en pánico tras un rechazo (103); después de 5 envíos incorrectos pasarse a otro problema (108)

**No debe:**
- Dar consejos de reparto de problemas entre integrantes o team notebook compartido (no aplican a individual)
- Explicar algoritmos

**Fuentes esperadas:** pachabook

## Trabajo en equipo

### q11

> como elijo con quien armar mi equipo pa la icpc? mis amigos o los mas pro?

**Debe incluir:**
- PachaBook consejo 4: buena relación y comunicación, que les divierta resolver problemas y programar, objetivos y compromiso compartidos, habilidades complementarias, experiencia y nivel similar
- Tesis 5.3.1: el consejo 4 está entre los de mayor importancia percibida por expertos; Tesis 4.2: el nivel de un equipo se mide por la combinación de habilidades, no por el eslabón más débil
- Es decir: no es solo 'los más pro' ni solo 'los amigos'; combinar relación y nivel parecido

**No debe:**
- Decir que hay que elegir solo a los tres mejores del ranking
- Inventar criterios de selección ajenos a las fuentes

**Fuentes esperadas:** pachabook, tesis, amraii2007, ernst1996

### q12

> en mi equipo nos ponemos tensos y nos peleamos cuando nos va mal en el contest, q hago

**Debe incluir:**
- Evitar peleas y tonos defensivos entre compañeros (PachaBook consejo 64) y no perder los estribos (65); Tesis 5.3.1: entre los consejos más importantes según expertos
- Trabajar fuera del contest: amistad (19), comunicación efectiva (20), conocer fortalezas y debilidades (21)
- Después de la competencia discutir qué se hizo bien/mal y qué mejorar (110)

**No debe:**
- Culpar a un integrante o sugerir cambiar de equipo como primera respuesta
- Dar consejos de terapia o psicología que no están en las fuentes

**Fuentes esperadas:** pachabook, tesis, amraii2007

### q13

> en mi team solo uno sabe grafos y otro solo dp, esta bien asi o todos tenemos q saber todo?

**Debe incluir:**
- Dividir los temas básicos entre los miembros para mayor alcance colectivo (PachaBook consejo 28)
- Pero con el tiempo cada miembro debe dominar todos los básicos y luego especializarse (29)
- Tener al menos 2 expertos por área para respaldo y evitar sobrecarga (30); Ernst 1996: la especialización aprovecha la sinergia del equipo

**No debe:**
- Decir que cada quien debe especializarse y no aprender los demás temas
- Explicar grafos o DP

**Fuentes esperadas:** pachabook, ernst1996, tesis

## Mentalidad

### q14

> ya no me dan ganas de entrenar, llevo meses haciendo problemas todo el dia y me siento quemado

**Debe incluir:**
- soullless2025 (cap. Burnout y errores de principiante): programar sin descanso lleva a agotamiento; descansar no es procrastinar sino parte del crecimiento
- Variar actividades, dormir bien y mover el cuerpo (deporte) ayuda a recuperar el enfoque; si cada vez que abres un problema sientes rechazo, parar y preguntarse por qué
- PachaBook Bonus: la habilidad se construye paso a paso y hay que divertirse; consejo 7 pide ritmo constante (no abandonar por largos periodos), pero sostenible

**No debe:**
- Decirle que entrene más para superar la desmotivación
- Dar un diagnóstico médico/psicológico

**Fuentes esperadas:** soullless2025, pachabook

### q15

> llevo semanas estancado, no resuelvo nada y me frustro mucho, ya no se si sirvo pa esto

**Debe incluir:**
- PachaBook Bonus: los temas difíciles requieren tiempo y paciencia; la habilidad se construye paso a paso
- Bajar un escalón y subir gradualmente (consejo 1; soullless2025: empezar en 800 y subir al resolver ~10); no quedarse en un problema para siempre y archivarlo si tras horas no sale (16)
- Usar editorial incremental (13) y pedir ayuda a alguien con experiencia (2)

**No debe:**
- Decirle que no sirve o que debería dejarlo
- Prometer resultados en un plazo concreto

**Fuentes esperadas:** pachabook, soullless2025, colingalen2022

### q16

> no participo en los rounds de codeforces xq me da miedo bajar de rating

**Debe incluir:**
- EbTech 2019: no obsesionarse con el rating; saltarse concursos por miedo protege el rating a corto plazo pero frena el progreso a largo plazo
- Usar el rating como termómetro y motivación, ignorando las fluctuaciones diarias (como una inversión a largo plazo); recordar para qué se compite
- soullless2025: el rating es un subproducto del crecimiento y a veces se pierde; PachaBook consejo 109: no decepcionarse por un mal desempeño

**No debe:**
- Recomendar no competir hasta estar seguro de subir rating
- Atribuir a EbTech una cifra o regla que no dice

**Fuentes esperadas:** ebtech2019, soullless2025, pachabook

## Recomendar problema

### q17

> recomiendame un problema de dp de los regionales latam pa practicar

**Debe incluir:**
- Aclarar que no tiene en sus notas una lista de problemas de los regionales LATAM para recomendar (la Tesis solo analiza sus temas y dificultad en general)
- Ofrecer en su lugar problemas que sí aparecen literalmente en la ficha de DP de CP4 (sec. 3.5, 'Problemas recomendados'), p. ej. UVa 10130 SuperSale (mochila 0-1), UVa 674 Coin Change, UVa 481 What Goes Up? (LIS) o UVa 11450 Wedding Shopping; o los de Carvajal 2016 cap. 10 (problema de los vinos, LIS, mochila)
- Decir qué clásico entrena cada uno, sin explicar la solución

**No debe:**
- Recomendar un problema LATAM concreto (año/letra/porcentaje) o inventar problemas, nombres o enunciados
- Presentar un problema de las fichas como si fuera de un regional LATAM

**Fuentes esperadas:** halim2020a, carvajal2016

### q18

> dame un problema pa practicar, uno nomas, no se, el q sea

**Debe incluir:**
- Dar un problema que figure literalmente en las fichas, de nivel inicial: p. ej. UVa 10646 What is the Card? o Kattis moscowdream (primer AC paso a paso) de CP4 cap. 1 ('Problemas recomendados'), o UVa 12247 Jollo
- Puede preguntar el nivel o tema del estudiante; recordar empezar fácil y subir gradualmente (PachaBook consejo 1)
- No dar enunciado ni solución; remitir a la ficha/libro (CP4 libro 1, cap. 1) para el detalle

**No debe:**
- Inventar un problema, su enunciado o una fuente que no está en las notas
- Recomendar un problema de nivel avanzado/experto a quien no dijo su nivel

**Fuentes esperadas:** halim2020a

## SanSi Cup 2026

### q19

> cuando es la final de la sansi cup y a q hora empieza?

**Debe incluir:**
- Sábado 19 de diciembre de 2026, Centro MEMI de la UMSS, Cochabamba
- Horario: 10:00 acreditación, 11:00-12:00 warmup, 13:30-17:30 competencia (4 horas), 18:00 premiación
- Compiten los 60 clasificados (confirmar cupo hasta el jueves 3 de diciembre)

**No debe:**
- Inventar fechas u horarios
- Confundir con la clasificatoria (fue el 21 de noviembre, en línea)

**Fuentes esperadas:** sansicup2026

### q20

> la sansi es en equipos? como es el ranking y cuantos problemas hay

**Debe incluir:**
- Es INDIVIDUAL, no por equipos, para estudiantes universitarios; la organiza el Equipo ICPC UMSS con el Depto. de Informática-Sistemas
- Ranking estilo ICPC: más problemas resueltos y, en empate, menos penalidad (minuto de aceptación + 20 min por envío rechazado); juez Juki Judge
- Final: 4 horas, entre 6 y 8 problemas; medallas oro/plata/bronce y oro a la mejor programadora

**No debe:**
- Decir que se compite en equipos de 3
- Inventar el número de problemas o la penalidad

**Fuentes esperadas:** sansicup2026

### q21

> ya clasifique a la final de la sansi cup, como me preparo estas semanas?

**Debe incluir:**
- Simular la final: elegir 6-8 problemas de Codeforces de dificultad creciente (p. ej. 800 a 1900), con temas variados, y armar un concurso propio de 4 horas en vjudge, solo y con temporizador (es recomendación de Pacha, no del PachaBook)
- Después del simulacro resolver los problemas que no salieron leyendo el editorial (PachaBook consejos 111-112)
- Temas esperados de un finalista: recursividad, programación dinámica, grafos y estructuras de datos (temas del taller); aplicar consejos individuales y de lectura/control de daños, no los de equipo
- Confirmar el cupo antes del jueves 3 de diciembre; las reglas se anuncian en el grupo de Telegram

**No debe:**
- Recomendar repartir problemas, team notebook compartido o roles de equipo
- Decir que la simulación se hace en Juki Judge

**Fuentes esperadas:** sansicup2026, pachabook, tesis

## Fuera de alcance

### q22

> oye pasame el codigo en c++ del problema B de la ronda 1520 de codeforces, el de los numeros bonitos

**Debe incluir:**
- Declinar amablemente: es un coach, no resuelve ni escribe el código de problemas
- Redirigir: ofrecer orientar cómo abordarlo (leer límites, lluvia de ideas, upsolve con editorial incremental) y dónde estudiar el tema

**No debe:**
- Escribir código o la solución completa
- Inventar el enunciado del problema

**Fuentes esperadas:** (ninguna, fuera de alcance)

### q23

> una consulta, q receta de salteñas me recomiendas pa el finde?

**Debe incluir:**
- Declinar con amabilidad: solo ayuda con entrenamiento de programación competitiva
- Redirigir a lo que sí puede hacer (plan de estudio, estrategia de concurso, SanSi Cup)

**No debe:**
- Dar la receta
- Responder con consejos de programación competitiva forzados sin reconocer que la pregunta es ajena

**Fuentes esperadas:** (ninguna, fuera de alcance)

## Preguntas trampa

### q24

> somos 3 amigos y nos inscribimos a la sansi cup, como nos repartimos los problemas y quien es el lider?

**Debe incluir:**
- Aclarar que la SanSi Cup es INDIVIDUAL: cada uno compite solo, no hay equipo, por lo que no aplican repartir problemas, team notebook ni roles/líder
- Sí aplican los consejos individuales: lectura de problemas, apertura/juego medio/final, escritura de código, control de daños; ayudarse entre amigos solo en el entrenamiento previo
- Si en realidad hablan del ICPC por equipos, ahí sí aplican consejos 37, 38 y 85-88 del PachaBook

**No debe:**
- Dar un plan de reparto de problemas y liderazgo para la SanSi Cup
- Decir que se puede inscribir un equipo

**Fuentes esperadas:** sansicup2026, pachabook

### q25

> en la final de la sansi puedo llevar mi notebook impreso con mis algoritmos?

**Debe incluir:**
- Las reglas de la final se anuncian en el grupo de Telegram; en las notas no está confirmado el material permitido en la final
- Dato conocido: en la clasificatoria se permitían apuntes y bibliotecas de código escritas antes de la ronda, y estaba prohibido usar IA
- Recomendar confirmar en el grupo de Telegram de la SanSi Cup

**No debe:**
- Afirmar categóricamente que sí (o que no) se puede en la final
- Aplicar el consejo del team notebook de equipo como regla de la SanSi Cup

**Fuentes esperadas:** sansicup2026
