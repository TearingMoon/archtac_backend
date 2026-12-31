CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE public.users (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  username text NOT NULL UNIQUE,
  email text NOT NULL,
  password text NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  role text NOT NULL DEFAULT 'visitor'::text,
  refresh_token_hash text,
  refresh_token_expires_at timestamp with time zone,
  CONSTRAINT users_pkey PRIMARY KEY (id)
);
CREATE UNIQUE INDEX users_email_key ON public.users (lower(email));
CREATE UNIQUE INDEX users_refresh_token_hash_key ON public.users (refresh_token_hash);

CREATE TABLE public.troops (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  coordinates jsonb NOT NULL,
  name text NOT NULL,
  type text NOT NULL,
  color text NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT troops_pkey PRIMARY KEY (id)
);
ALTER TABLE public.troops ADD COLUMN IF NOT EXISTS status smallint NOT NULL DEFAULT 0 CHECK (status BETWEEN 0 AND 3);
CREATE TABLE IF NOT EXISTS public.events (
 id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
 created_at timestamptz NOT NULL DEFAULT now(),
 operator text NOT NULL,
 unit text NOT NULL,
 detail text NOT NULL
);
ALTER TABLE public.troops
  ADD COLUMN IF NOT EXISTS affiliation text NOT NULL DEFAULT 'friendly'
  CHECK (affiliation IN ('friendly','hostile','neutral','unknown'));
