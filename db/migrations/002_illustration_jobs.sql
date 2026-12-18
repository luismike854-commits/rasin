-- Génération d'illustrations IA en arrière-plan, avec suivi de progression et remboursement.
CREATE TABLE illustration_jobs (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  book_id     uuid NOT NULL REFERENCES books(id) ON DELETE CASCADE,
  user_id     uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  status      text NOT NULL DEFAULT 'queued' CHECK (status IN ('queued', 'running', 'done', 'partial', 'failed')),
  total       int NOT NULL,
  done        int NOT NULL DEFAULT 0,
  failed      int NOT NULL DEFAULT 0,
  credits     int NOT NULL DEFAULT 0,
  refunded    boolean NOT NULL DEFAULT false,
  error       text,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX illustration_jobs_book_idx ON illustration_jobs(book_id, created_at DESC);
-- Une seule génération en cours par livre.
CREATE UNIQUE INDEX illustration_jobs_active_idx ON illustration_jobs(book_id) WHERE status IN ('queued', 'running');
