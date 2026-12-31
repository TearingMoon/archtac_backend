ALTER TABLE public.troops
  ADD COLUMN IF NOT EXISTS affiliation text NOT NULL DEFAULT 'friendly'
  CHECK (affiliation IN ('friendly','hostile'));
