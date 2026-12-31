ALTER TABLE public.troops ADD COLUMN IF NOT EXISTS status smallint NOT NULL DEFAULT 0 CHECK (status BETWEEN 0 AND 3);
CREATE TABLE IF NOT EXISTS public.events (
 id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
 created_at timestamptz NOT NULL DEFAULT now(),
 operator text NOT NULL,
 unit text NOT NULL,
 detail text NOT NULL
);
