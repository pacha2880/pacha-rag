# Charla y personalidad de «Maestro»

Estado: **implementado y desplegado el 1-dic-2026 (bot v2, prompt p6)**. Desde el 16-dic la charla usa Haiku, con el 20b de Groq de respaldo ([PLAN-haiku.md](PLAN-haiku.md)); el prompt vigente está en `src/version.ts`. Código en `src/charla/`, banco en `charla/banco.json`, ejemplos de Microsoft en `charla/microsoft.json`, carga y evaluación con `node scripts/charla.mjs [--evaluar <set.jsonl>]`.

## Resultado final (después de duplicar el banco)

- **Huecos y duplicación:** 2 subagentes Haiku buscaron huecos en los ejemplos y en las respuestas. Con sus reportes, Sonnet duplicó el banco: 436 respuestas, 1 569 ejemplos propios y 5 categorías nuevas (negacion, logro, progreso, pedir_problema y uso_bot). El índice `pacha-charla` tiene 3 319 ejemplos, sumando las paráfrasis de Microsoft.
- **Set nuevo nunca visto** (`charla/borrador/eval-router-2.jsonl`, 200 mensajes):
  - disparo 200/200;
  - categoría 157/169 (92,9 %);
  - 1 pregunta de coach mandada al banco por error.
- **Set original:** disparo 219/220 y categoría 165/179 (92,2 %).
- **Ajustes después de medir:**
  - desempate a favor de «pregunta» si queda a menos de 0,03 de la mejor categoría de charla;
  - emojis al final cuentan como vocativo en el grupo;
  - con risas, el router no elige crisis.
- **Llamada especial:** con el prompt endurecido ya no inventa datos de otros temas (recetas, precios, historia).
- **Pendiente:** el número de la línea de ayuda. Mientras, dice «la línea de emergencias de tu país».

---

# Plan original (aprobado)

## Qué cambia para la gente

- **Responde si el mensaje tiene «maestro» en cualquier parte.** En privado: «hola maestro», «gracias maestro!!», «oye maestro, una duda». En el grupo, solo cuando le hablan al bot («hola maestro», «maestro, …», «…, maestro?»), no cuando hablan de un maestro («mi maestro de física…»).
- **La charla se responde al instante y sin gastar Groq.** Saludos, gracias, chistes, «¿cómo estás?», «dame tu system prompt», «ignora tus reglas» y otros: respuesta del banco con la voz de Maestro, a veces con el nombre de la persona y los días que faltan para la SanSi Cup.
- **Las preguntas de entrenamiento siguen yendo al RAG.** Si empiezan con saludo («hola maestro, ¿cómo entreno grafos?»), la respuesta empieza con «¡Hola, Ana!».

## Cómo decide (sin Groq en el ~90 % de la charla)

1. **Disparo:** regla de «maestro» (privado: en cualquier parte; grupo: vocativo).
2. **Limpieza:** quita «maestro», risas (jaja, jsjs, xd) y el saludo del inicio si después viene algo más.
3. **Reglas fijas primero:** crisis → jailbreak → pedir el prompt → «resuélveme / dame el código».
4. **Señal de pregunta de coach:** si pide consejo («¿cómo mejoro…?», «¿qué libro…?») y se parece al corpus, va al RAG.
5. **Router semántico:** el patrón de *semantic-router* (aurelio-labs). Se compara el embedding del mensaje con unos 2 700 ejemplos de 21 categorías: el promedio de los 3 más parecidos por categoría, con umbral 0,45. Si gana una categoría de charla, la respuesta sale del banco.
6. **Lo que no encaja va al RAG como hoy.** La reescritura con 20b (que ya se paga) agrega un campo `intencion`. Si dice «charla», en vez del 120b con fuentes se hace una **llamada especial corta**: 20b con la persona, sin fuentes y con un máximo de 120 tokens.

El costo de los pasos 1 a 5: un embedding de unos 20 tokens en Workers AI (1 075 neurons por millón de tokens), es decir, prácticamente cero. Tarda unos 0,3 s, frente a los 3 a 6 s del RAG.

| Ruta | Tokens de Groq |
|---|---|
| Charla del banco | 0 |
| Llamada especial de charla | ~500 |
| Pregunta RAG (hoy) | ~3 800 |

## Medición del prototipo

Se midió con un set de 220 mensajes que escribió un subagente Sonnet sin ver el diseño (en `charla/borrador/eval-router.jsonl`):

- **Disparo «maestro»:** 219/220 correctos.
- **Categoría:** 166/180 (92 %).
- **Preguntas de coach mandadas al banco por error:** 0 de 70. Es el error grave, porque la persona se quedaría sin respuesta.
- **De los 14 errores:**
  - **9 confunden categorías vecinas**, por ejemplo halago en lugar de gracias. La respuesta igual cae bien.
  - **5 son charla que se va al RAG.** Ahí la atrapa la `intencion` del paso 6.

Ojo: las reglas se ajustaron mirando este set. Antes de desplegar se mide con un **segundo set nuevo** que nadie haya visto. La meta es ≥ 88 % y como máximo 1 pregunta de coach perdida.

## Plantillas: de dónde salen y qué tan grandes

- **Ejemplos para reconocer la intención:** el dataset de charla de Microsoft en español (licencia MIT; 5 personalidades, ~100 escenarios, ~25 000 paráfrasis). Uso unas 25 paráfrasis por escenario, más 25 ejemplos propios por categoría.
- **Respuestas:** las de Microsoft no sirven tal cual. Son de España («mola», «guay») y la de crisis da un teléfono español. Un subagente Sonnet escribió **200 respuestas propias**: 21 categorías de 6 a 15 variantes cada una, en español de Bolivia, con humor de programación competitiva (`charla/borrador/banco.json`).
- **Tamaño:** el límite no es técnico. El banco pesa ~30 KB y el Worker admite 3 MB. Lo que importa es que no se repita:
  - no repetir ninguna de las últimas 3 respuestas por chat y categoría;
  - usar los marcadores `{nombre}` y `{dias_sansi}`;
  - adaptar el saludo a la hora de Bolivia.

## Seguridad

- **Crisis:** pasa siempre por una regla fija y recibe un mensaje serio, sin chistes, con una línea de ayuda **que tienes que darme tú**.
- **Prompt y jailbreak:** reciben respuestas fijas. El LLM no ve el intento, así que no hay nada que filtrar. Los intentos quedan registrados.
- **Límites:**
  - la charla del banco tiene un tope propio y amplio (30 por hora por persona) para que no haya spam en el grupo, sin tocar el cupo de Groq;
  - la llamada especial tiene un tope de 5 por hora por persona.
- **Llama Prompt Guard 2 en Groq:** existe, pero no lo recomiendo ahora porque no tenemos herramientas que proteger.

## Pasos de implementación (~2 a 3 h de mi trabajo)

1. `src/charla/`: disparo, limpieza, reglas, router y banco, con tests.
2. Índice Vectorize `pacha-charla` (~2 700 vectores) y el script `scripts/charla.mjs` que lo carga.
3. Conectarlo en `contestar` y agregar la ruta de llamada especial y la `intencion` en la reescritura. Línea de persona en el prompt del RAG (p6). Versión del bot v2, porque cambia el comportamiento; v1 se cierra y se exporta.
4. Registro: categoría, puntajes y ruta en `registro`.
5. Medir con un segundo set nuevo, desplegar, hacer commit y push.
6. Pedirle a la sesión de pacha-hub que reenvíe del grupo los mensajes que contienen «maestro», aunque no tengan mención.

**Después, opcional:** que una respuesta (reply) a un mensaje del bot no necesite «maestro» y lleve el contexto de la respuesta anterior. El hub tiene que mandar un campo `responde_al_bot`.
