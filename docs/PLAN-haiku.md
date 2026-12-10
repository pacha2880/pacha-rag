# Plan: probar Claude Haiku 5.5 en lugar de Groq (10-dic-2026)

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

## Resultado

(se completa al final)
