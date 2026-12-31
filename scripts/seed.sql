WITH original(coordinates,name,kind,color,status) AS (VALUES
  ('{"x":-3.7038,"y":40.4168}','Alfa 01','Infantería','#65e8ae',0),
  ('{"x":-8.41,"y":43.36}','Bravo 02','Blindados','#65e8ae',1),
  ('{"x":2.17,"y":41.39}','Charlie 03','Artillería','#65e8ae',0),
  ('{"x":-0.377,"y":39.47}','Delta 04','Reconocimiento','#65e8ae',2),
  ('{"x":-5.99,"y":37.39}','Echo 05','Infantería','#65e8ae',0),
  ('{"x":-9.14,"y":38.72}','Foxtrot 06','Logística','#65e8ae',3),
  ('{"x":-2.93,"y":43.26}','Golf 07','Sanidad','#65e8ae',0),
  ('{"x":-4.42,"y":36.72}','Hotel 08','Blindados','#65e8ae',1)
)
INSERT INTO public.troops (coordinates,name,type,color,status)
SELECT coordinates::jsonb,name,kind,color,status FROM original
WHERE NOT EXISTS (SELECT 1 FROM public.troops t WHERE t.name=original.name);

-- Fictional demo units. Stable identifiers preserve edits when this seed is reapplied.
WITH demo(seq, name, lon, lat, kind, affiliation, status) AS (VALUES
  (9, 'Boreal 09', -149.9, 61.2, 'Infantería', 'friendly', 0),
  (10, 'Cedro 10', -123.12, 49.28, 'Artillería', 'neutral', 1),
  (11, 'Sierra 11', -115.14, 36.17, 'Sanidad', 'hostile', 0),
  (12, 'Cumbre 12', -104.99, 39.74, 'Reconocimiento', 'unknown', 2),
  (13, 'Lago 13', -97.14, 49.89, 'Blindados', 'neutral', 3),
  (14, 'Faro 14', -73.56, 45.5, 'Logística', 'hostile', 0),
  (15, 'Roble 15', -87.63, 41.88, 'Infantería', 'unknown', 1),
  (16, 'Duna 16', -96.8, 32.78, 'Artillería', 'friendly', 0),
  (17, 'Coral 17', -80.19, 25.76, 'Sanidad', 'hostile', 1),
  (18, 'Ámbar 18', -99.13, 19.43, 'Reconocimiento', 'unknown', 0),
  (19, 'Quetzal 19', -90.51, 14.63, 'Blindados', 'friendly', 2),
  (20, 'Istmo 20', -79.52, 8.98, 'Logística', 'neutral', 3),
  (21, 'Brisa 21', -66.1, 18.47, 'Infantería', 'unknown', 0),
  (22, 'Andes 22', -74.07, 4.71, 'Artillería', 'friendly', 1),
  (23, 'Pacífico 23', -77.04, -12.05, 'Sanidad', 'neutral', 0),
  (24, 'Puma 24', -68.12, -16.5, 'Reconocimiento', 'hostile', 1),
  (25, 'Austral 25', -70.67, -33.45, 'Blindados', 'friendly', 0),
  (26, 'Cóndor 26', -68.3, -54.8, 'Logística', 'neutral', 2),
  (27, 'Pampa 27', -58.38, -34.6, 'Infantería', 'hostile', 3),
  (28, 'Selva 28', -60.02, -3.1, 'Artillería', 'unknown', 0),
  (29, 'Atlántico 29', -38.5, -12.97, 'Sanidad', 'neutral', 1),
  (30, 'Cauce 30', -47.88, -15.79, 'Reconocimiento', 'hostile', 0),
  (31, 'Hielo 31', -21.94, 64.15, 'Blindados', 'unknown', 1),
  (32, 'Norte 32', 18.96, 69.65, 'Logística', 'friendly', 0),
  (33, 'Brezo 33', -3.19, 55.95, 'Infantería', 'hostile', 2),
  (34, 'Olivo 34', 12.5, 41.9, 'Artillería', 'unknown', 3),
  (35, 'Águila 35', 21.01, 52.23, 'Sanidad', 'friendly', 0),
  (36, 'Delta 36', 28.98, 41.01, 'Reconocimiento', 'neutral', 1),
  (37, 'Atlas 37', -7.59, 33.57, 'Blindados', 'unknown', 0),
  (38, 'Sahel 38', -17.45, 14.69, 'Logística', 'friendly', 1),
  (39, 'Nilo 39', 31.24, 30.04, 'Infantería', 'neutral', 0),
  (40, 'Acacia 40', 3.39, 6.45, 'Artillería', 'hostile', 2),
  (41, 'Rift 41', 36.82, -1.29, 'Sanidad', 'friendly', 3),
  (42, 'Ébano 42', 15.3, -4.32, 'Reconocimiento', 'neutral', 0),
  (43, 'Cabo 43', 18.42, -33.92, 'Blindados', 'hostile', 1),
  (44, 'Índigo 44', 47.51, -18.88, 'Logística', 'unknown', 0),
  (45, 'Arena 45', 46.68, 24.71, 'Infantería', 'neutral', 1),
  (46, 'Oasis 46', 55.27, 25.2, 'Artillería', 'hostile', 0),
  (47, 'Estepa 47', 71.43, 51.13, 'Sanidad', 'unknown', 2),
  (48, 'Taiga 48', 82.92, 55.03, 'Reconocimiento', 'friendly', 3),
  (49, 'Glaciar 49', 129.73, 62.03, 'Blindados', 'hostile', 0),
  (50, 'Loto 50', 77.21, 28.61, 'Logística', 'unknown', 1),
  (51, 'Tigre 51', 72.88, 19.08, 'Infantería', 'friendly', 0),
  (52, 'Bambú 52', 100.5, 13.75, 'Artillería', 'neutral', 1),
  (53, 'Jade 53', 116.41, 39.9, 'Sanidad', 'unknown', 0),
  (54, 'Grulla 54', 139.69, 35.69, 'Reconocimiento', 'friendly', 2),
  (55, 'Isla 55', 120.98, 14.6, 'Blindados', 'neutral', 3),
  (56, 'Orquídea 56', 106.85, -6.21, 'Logística', 'hostile', 0),
  (57, 'Arrecife 57', 147.18, -9.48, 'Infantería', 'friendly', 1),
  (58, 'Marfil 58', 115.86, -31.95, 'Artillería', 'neutral', 0),
  (59, 'Eucalipto 59', 130.84, -12.46, 'Sanidad', 'hostile', 1),
  (60, 'Sur 60', 151.21, -33.87, 'Reconocimiento', 'unknown', 0),
  (61, 'Kiwi 61', 174.76, -36.85, 'Blindados', 'neutral', 2),
  (62, 'Laguna 62', 178.45, -18.14, 'Logística', 'hostile', 3),
  (63, 'Volcán 63', -157.86, 21.31, 'Infantería', 'unknown', 0),
  (64, 'Perla 64', -149.57, -17.54, 'Artillería', 'friendly', 1)
)
INSERT INTO public.troops (id, name, coordinates, type, affiliation, status, color)
SELECT ('ac3d0000-0000-4000-8000-' || lpad(seq::text,12,'0'))::uuid,
       name, jsonb_build_object('x',lon,'y',lat), kind, affiliation, status,
       CASE affiliation WHEN 'friendly' THEN '#80E0FF' WHEN 'hostile' THEN '#FF8080'
                        WHEN 'neutral' THEN '#AAFFAA' ELSE '#FFFF80' END
FROM demo
WHERE NOT EXISTS (SELECT 1 FROM public.troops t WHERE t.name=demo.name)
ORDER BY seq
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.users (username, email, password, role)
VALUES (
  'admin',
  'admin@local.test',
  '$2b$10$eqccupOXPnmpCynWMglhP.ZvXUJFDRKAd9sfTg7yNOrPc4Q06ctsO',
  'admin'
) ON CONFLICT DO NOTHING;
