# Plan: probar Claude Haiku 5.5 en lugar de Groq (10-dic-2026)

Estado: **hecho el 16-dic-2026**, Haiku está en producción (ver «Resultado»). Los pasos quedan como registro.

**Objetivo:** ver si `claude-haiku-5-5` responde mejor que el gpt-oss de Groq. Se mantiene nuestro limitador de cupo para gastar poco.

## Costo con nuestros topes

Precio de Haiku 5.5: $0,10 por millón de tokens de entrada y $0,50 por millón de salida. El razonamiento se cobra como salida, y nuestro limitador ya lo cuenta, porque reserva y ajusta con el uso total.

Hoy el tope por modelo es de 100 000 tokens al día (la mitad de lo gratis en Groq). Si Haiku reemplaza a los dos modelos de Groq con los mismos topes, el máximo es de 200 000 tokens al día. Una pregunta del RAG lleva más o menos un 85 % de entrada y un 15 % de salida.

| Escenario | Tokens por día | Costo por día | Costo por mes |
|---|---|---|---|
| Uso actual (unas 15 preguntas al día) | ~65 000 | ~$0,012 | **~$0,35** |
| Los topes llenos todos los días | 200 000 | ~$0,032 | **~$1** |
| Peor caso imposible (todo salida, topes llenos) | 200 000 | $0,10 | $3 |

Con el limitador puesto, el gasto tiene un techo de unos $3 al mes aunque alguien abuse. Además conviene poner un límite de gasto en la consola de Anthropic.

## Pasos

1. **Debate:** dos Opus discuten cómo configurar Haiku (en qué pasos usarlo, razonamiento sí o no, esfuerzo, respaldo) y los pendientes de la revisión de logs. Un tercer Opus decide. Todo queda en `revisiones/debates/`, que es local.
2. **Setup:** Pacha pega la key en `.dev.vars` y un script la sube como secret del Worker sin mostrarla.
3. **Integración:** Anthropic entra como proveedor en `src/llm.ts` con el SDK oficial y con los mismos topes del limitador. Al principio solo se usa desde `/admin/preguntar`.
4. **Medición:** las 24 preguntas estilo Codeforces con Haiku, comparadas a ciegas por un juez contra el 120b de Groq con el prompt p8.
5. **Decisión:** con los números, decidir la cadena de modelos en producción y anotarlo.

## Resultado (16-dic-2026): Haiku pasa a producción

**Medición:** 47 casos (las 24 preguntas estilo Codeforces más casos reales de los logs), con FUENTES congeladas: todos los modelos recibieron los mismos mensajes. Un juez Sonnet comparó a ciegas, con el orden sorteado en cada par.

| Comparación | Gana la primera | Gana la segunda | Empate |
|---|---|---|---|
| RAG: Haiku sin razonar contra Groq 120b | **25** (19 de 24 en Codeforces) | 4 | 2 |
| RAG: Haiku razonando contra Haiku sin razonar | 14 | 16 | 1 |
| Charla: Haiku contra Groq 20b | **7** | 1 | 0 |
| Doble sentido: razonando contra sin razonar | 4 | 4 | 0 |

**Chequeo automático:**

| | Groq 120b | Haiku sin razonar | Haiku razonando |
|---|---|---|---|
| SIN_INFO | 2 | 0 | — |
| Respaldo de Workers AI (por falta de cupo) | 18 de 31 | 0 | — |
| Latencia p95 | 9,5 s | 3,6 s | — |
| Respuestas cortadas | — | 0 | 6 de 31 (el razonamiento se come el `max_tokens`) |

En la charla, el 20b metió «off-by-one» o 🚀 en 2 de 8 respuestas; Haiku, en ninguna.

**Decisión:** se cumplen los criterios del veredicto del debate.
- **Cadena del RAG:** Haiku sin razonar (esfuerzo `low`, 450 tokens), luego Groq 120b, Groq 20b y Workers AI.
- **Charla:** Haiku y luego el 20b.
- **Reescritura:** sigue en el 20b.
- **Razonamiento:** queda apagado, porque no mejora y corta respuestas.
- **Doble sentido:** sigue con el banco de respuestas de Pacha. Haiku a veces lo responde en serio.

**Ajustes al pasar a producción:**
- **Prompt p10:** quien escribe es un estudiante, no Pacha (Haiku le decía «Ánimo, Pacha»), y no se habla de «las fuentes».
- **Tope por minuto de Haiku:** 20 000 tokens y 30 pedidos, en vez de 4 000 tokens. Los topes por hora y por día no cambian, así que el gasto máximo sigue en unos $1 al mes.

**Archivos:** `scripts/medir-modelos.mjs` y `scripts/pares-juez.mjs`. Los resultados quedan solo en local, en `revisiones/mediciones/2026-12-10_haiku/`, porque tienen mensajes de personas.

## 1-ene-2027: respuestas más cortas y sin cortes (prompt p13)

- Con 450 tokens se cortaban 4 de 18 respuestas de prueba (la más larga usó 534). El límite de Haiku sube a 600; Groq y Workers AI siguen en 450. El texto de un intento cortado queda en `registro.intentos[].texto_cortado`.
- Bajar el máximo de 180 a 120 palabras solo en el prompt de sistema casi no acortó. Repetirlo al final, junto a la pregunta, sí.
- Prohibir la palabra «fuentes» la empeoró (12 de 24 respuestas, contra 6 de 24 en p12). Funcionó quitarla del prompt: el bloque ahora se llama «LO QUE SABES» y cada texto trae «DE:».
- Resultado en 8 preguntas × 3: mediana de 163 a 127 palabras, máximo de 220 a 156, tokens máximos de 539 a 348, «fuentes» en 1 de 24.
