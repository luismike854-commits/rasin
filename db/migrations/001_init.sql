-- RÈVORA — schéma initial
-- Principe : collecte minimale. Les enfants n'ont pas de compte : ce sont des profils
-- rattachés au compte d'un parent / responsable légal. Aucune photo, aucune date de naissance.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE users (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email           text NOT NULL UNIQUE,
  password_hash   text NOT NULL,
  display_name    text NOT NULL,
  role            text NOT NULL DEFAULT 'parent' CHECK (role IN ('parent', 'admin')),
  locale          text NOT NULL DEFAULT 'fr',
  parent_pin_hash text,
  guardian_confirmed_at timestamptz NOT NULL,
  created_at      timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE sessions (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash  text NOT NULL UNIQUE,
  parent_unlocked_until timestamptz,
  expires_at  timestamptz NOT NULL,
  created_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX sessions_user_idx ON sessions(user_id);

-- Profil enfant : un prénom ou pseudonyme et une tranche d'âge, rien de plus.
CREATE TABLE child_profiles (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  nickname    text NOT NULL,
  age_band    text NOT NULL CHECK (age_band IN ('3-5', '6-8', '9-12')),
  settings    jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX child_profiles_user_idx ON child_profiles(user_id);

-- Héros illustré. `reference_sheet` = fiche de référence visuelle (cohérence des illustrations).
CREATE TABLE heroes (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  child_id        uuid REFERENCES child_profiles(id) ON DELETE CASCADE,
  name            text NOT NULL,
  age             int NOT NULL CHECK (age BETWEEN 2 AND 14),
  appearance      jsonb NOT NULL,
  personality     text NOT NULL,
  talents         text[] NOT NULL DEFAULT '{}',
  companion       text NOT NULL,
  reference_sheet jsonb NOT NULL,
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX heroes_user_idx ON heroes(user_id);

-- Collections (8 univers) et catalogue extensible : le contenu d'une aventure est stocké en JSON.
CREATE TABLE collections (
  slug        text PRIMARY KEY,
  sort_order  int NOT NULL DEFAULT 0,
  data        jsonb NOT NULL
);

CREATE TABLE stories (
  slug            text PRIMARY KEY,
  collection_slug text NOT NULL REFERENCES collections(slug),
  sort_order      int NOT NULL DEFAULT 0,
  published       boolean NOT NULL DEFAULT true,
  content         jsonb NOT NULL,
  version         int NOT NULL DEFAULT 1,
  updated_at      timestamptz NOT NULL DEFAULT now()
);

-- Base documentaire culturelle pour « Derrière la magie ».
CREATE TABLE culture_entries (
  slug          text PRIMARY KEY,
  data          jsonb NOT NULL,
  review_status text NOT NULL DEFAULT 'to_verify' CHECK (review_status IN ('to_verify', 'validated', 'rejected')),
  reviewed_by   uuid REFERENCES users(id) ON DELETE SET NULL,
  reviewed_at   timestamptz,
  updated_at    timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE books (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  child_id        uuid REFERENCES child_profiles(id) ON DELETE SET NULL,
  hero_id         uuid REFERENCES heroes(id) ON DELETE SET NULL,
  story_slug      text NOT NULL REFERENCES stories(slug),
  locale          text NOT NULL,
  length          text NOT NULL CHECK (length IN ('short', 'medium', 'long')),
  title           text NOT NULL,
  selections      jsonb NOT NULL,
  hero_snapshot   jsonb NOT NULL,
  content         jsonb NOT NULL,
  progress        jsonb NOT NULL DEFAULT '{"path": [], "decisions": {}}'::jsonb,
  generation_mode text NOT NULL CHECK (generation_mode IN ('demo', 'ai')),
  status          text NOT NULL DEFAULT 'ready' CHECK (status IN ('ready', 'hidden', 'flagged')),
  credits_spent   int NOT NULL DEFAULT 0,
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX books_user_idx ON books(user_id);

-- Formules configurables depuis l'administration.
CREATE TABLE plans (
  code            text PRIMARY KEY,
  sort_order      int NOT NULL DEFAULT 0,
  price_cents     int NOT NULL DEFAULT 0,
  currency        text NOT NULL DEFAULT 'usd',
  interval        text CHECK (interval IN ('month', 'year')),
  monthly_credits int NOT NULL DEFAULT 0,
  signup_credits  int NOT NULL DEFAULT 0,
  max_children    int NOT NULL DEFAULT 1,
  stripe_price_id text,
  active          boolean NOT NULL DEFAULT true,
  data            jsonb NOT NULL
);

CREATE TABLE credit_packs (
  code            text PRIMARY KEY,
  credits         int NOT NULL,
  price_cents     int NOT NULL,
  currency        text NOT NULL DEFAULT 'usd',
  stripe_price_id text,
  active          boolean NOT NULL DEFAULT true
);

CREATE TABLE subscriptions (
  user_id                uuid PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  plan_code              text NOT NULL REFERENCES plans(code),
  status                 text NOT NULL,
  stripe_customer_id     text,
  stripe_subscription_id text UNIQUE,
  current_period_end     timestamptz,
  updated_at             timestamptz NOT NULL DEFAULT now()
);

-- Grand livre des crédits : le solde est la somme des mouvements.
CREATE TABLE credit_ledger (
  id          bigserial PRIMARY KEY,
  user_id     uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  delta       int NOT NULL,
  reason      text NOT NULL,
  ref         text,
  created_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX credit_ledger_user_idx ON credit_ledger(user_id);
CREATE UNIQUE INDEX credit_ledger_ref_uniq ON credit_ledger(reason, ref) WHERE ref IS NOT NULL;

-- Demandes d'achat émises en mode enfant : un parent doit les valider.
CREATE TABLE purchase_requests (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  child_id    uuid REFERENCES child_profiles(id) ON DELETE CASCADE,
  kind        text NOT NULL CHECK (kind IN ('credit_pack', 'plan', 'export')),
  item_code   text NOT NULL,
  note        text,
  status      text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at  timestamptz NOT NULL DEFAULT now(),
  decided_at  timestamptz
);

CREATE TABLE reports (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     uuid REFERENCES users(id) ON DELETE SET NULL,
  book_id     uuid REFERENCES books(id) ON DELETE CASCADE,
  page_id     text,
  reason      text NOT NULL CHECK (reason IN ('inappropriate', 'cultural_error', 'scary', 'bug', 'other')),
  details     text,
  status      text NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'resolved', 'dismissed')),
  created_at  timestamptz NOT NULL DEFAULT now(),
  resolved_at timestamptz
);

CREATE TABLE moderation_events (
  id          bigserial PRIMARY KEY,
  book_id     uuid REFERENCES books(id) ON DELETE CASCADE,
  target      text NOT NULL,
  provider    text NOT NULL,
  flagged     boolean NOT NULL,
  details     jsonb,
  created_at  timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE app_settings (
  key   text PRIMARY KEY,
  value jsonb NOT NULL
);

CREATE TABLE stripe_events (
  id          text PRIMARY KEY,
  type        text NOT NULL,
  received_at timestamptz NOT NULL DEFAULT now()
);
