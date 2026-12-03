-- pacha-rag: chunks del corpus (texto + contexto de Contextual Retrieval), búsqueda por palabras (FTS5)
-- y datos de problemas de regionales LATAM para recomendar práctica.

CREATE TABLE chunks (
  id        TEXT PRIMARY KEY,          -- sha256(fuente + texto), el mismo id que en Vectorize
  fuente    TEXT NOT NULL,             -- pachabook, tesis, liu2008, halim2020a, ...
  tipo      TEXT NOT NULL,             -- consejo | comentario | pachabook-otro | tesis | articulo | libro-ficha
  titulo    TEXT NOT NULL,
  ref       TEXT NOT NULL,             -- cómo citarlo en la respuesta
  contexto  TEXT,                      -- 1-2 frases que sitúan el chunk en su documento
  texto     TEXT NOT NULL,
  consejo   INTEGER,                   -- número de consejo del PachaBook, si aplica
  palabras  INTEGER NOT NULL
);
CREATE INDEX idx_chunks_fuente ON chunks(fuente);
CREATE INDEX idx_chunks_consejo ON chunks(consejo);

-- BM25 sobre título + contexto + texto. remove_diacritics: "programacion" encuentra "programación".
CREATE VIRTUAL TABLE chunks_fts USING fts5(
  id UNINDEXED, titulo, contexto, texto,
  tokenize = 'unicode61 remove_diacritics 2'
);

CREATE TABLE latam_tags (
  numero     INTEGER NOT NULL,
  tipo       TEXT NOT NULL,            -- general | especifico
  nombre     TEXT NOT NULL,
  PRIMARY KEY (tipo, numero)
);

CREATE TABLE latam_problemas (
  anio            INTEGER NOT NULL,
  competencia     TEXT NOT NULL,
  problema        TEXT NOT NULL,       -- letra
  equipos         INTEGER NOT NULL,
  resueltos       INTEGER NOT NULL,
  intentos        INTEGER NOT NULL,
  pct_resueltos   REAL NOT NULL,       -- resueltos / equipos * 100
  pct_exito       REAL NOT NULL,       -- resueltos / intentos * 100
  tags_general    TEXT NOT NULL,       -- números separados por ';' (ver latam_tags)
  tags_especifico TEXT NOT NULL,
  url             TEXT,                -- gym de Codeforces, se completa después
  PRIMARY KEY (anio, competencia, problema)
);
