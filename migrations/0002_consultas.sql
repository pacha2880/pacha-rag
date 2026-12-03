-- Registro de cada consulta respondida. Campos planos para SQL rápido + JSON con el registro completo.
-- `version` identifica la versión del bot (ver src/version.ts). Si cambia lo que se guarda, solo cambia `registro`.
CREATE TABLE consultas (
  id          INTEGER PRIMARY KEY,
  creado      TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  version     TEXT NOT NULL,             -- p. ej. "v1" (la etiqueta corta; el detalle va en version_det)
  version_det TEXT NOT NULL,             -- JSON: {bot, commit, prompt, chunking, corpus}
  chat_id     INTEGER NOT NULL,
  user_id     INTEGER,
  username    TEXT,
  pregunta    TEXT NOT NULL,
  respuesta   TEXT,
  modelo      TEXT,
  tokens_in   INTEGER,
  tokens_out  INTEGER,
  latencia_ms INTEGER,
  error       TEXT,
  feedback    TEXT,                      -- vacío por ahora (👍/👎 más adelante)
  registro    TEXT NOT NULL              -- JSON: reescrituras, chunks (texto y puntaje), prompt exacto, respuesta cruda, cupo
);
CREATE INDEX idx_consultas_version ON consultas(version, id);
CREATE INDEX idx_consultas_creado ON consultas(creado);

-- Metadatos del índice (p. ej. la huella del corpus que subió el último ingest).
CREATE TABLE meta (
  clave TEXT PRIMARY KEY,
  valor TEXT NOT NULL
);
