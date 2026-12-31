ALTER TABLE public.troops
  DROP CONSTRAINT troops_affiliation_check,
  ADD CONSTRAINT troops_affiliation_check CHECK (affiliation IN ('friendly','hostile','neutral','unknown'));
