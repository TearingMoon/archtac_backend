INSERT INTO public.troops (coordinates, name, type, color)
VALUES
  ('{"x": 120, "y": 85}'::jsonb, 'Alpha', 'infantry', '#d84a4a'),
  ('{"x": 240, "y": 160}'::jsonb, 'Bravo', 'cavalry', '#4387c7'),
  ('{"x": 360, "y": 110}'::jsonb, 'Charlie', 'artillery', '#e3b341'),
  ('[420, 260]'::jsonb, 'Delta', 'scout', '#55a66f');

INSERT INTO public.users (username, email, password, role)
VALUES (
  'admin',
  'admin@local.test',
  '$2b$10$eqccupOXPnmpCynWMglhP.ZvXUJFDRKAd9sfTg7yNOrPc4Q06ctsO',
  'admin'
);