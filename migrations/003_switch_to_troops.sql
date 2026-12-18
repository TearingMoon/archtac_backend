CREATE EXTENSION IF NOT EXISTS pgcrypto;

ALTER TABLE public.users DROP COLUMN IF EXISTS name;

CREATE TABLE IF NOT EXISTS public.troops (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  coordinates jsonb NOT NULL,
  name text NOT NULL,
  type text NOT NULL,
  color text NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT troops_pkey PRIMARY KEY (id)
);