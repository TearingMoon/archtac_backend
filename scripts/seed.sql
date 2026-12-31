INSERT INTO public.troops (coordinates,name,type,color,status) VALUES
  ('{"x":-3.7038,"y":40.4168}','Alfa 01','Infantería','#65e8ae',0),
  ('{"x":-8.41,"y":43.36}','Bravo 02','Blindados','#65e8ae',1),
  ('{"x":2.17,"y":41.39}','Charlie 03','Artillería','#65e8ae',0),
  ('{"x":-0.377,"y":39.47}','Delta 04','Reconocimiento','#65e8ae',2),
  ('{"x":-5.99,"y":37.39}','Echo 05','Infantería','#65e8ae',0),
  ('{"x":-9.14,"y":38.72}','Foxtrot 06','Logística','#65e8ae',3),
  ('{"x":-2.93,"y":43.26}','Golf 07','Sanidad','#65e8ae',0),
  ('{"x":-4.42,"y":36.72}','Hotel 08','Blindados','#65e8ae',1);

INSERT INTO public.users (username, email, password, role)
VALUES (
  'admin',
  'admin@local.test',
  '$2b$10$eqccupOXPnmpCynWMglhP.ZvXUJFDRKAd9sfTg7yNOrPc4Q06ctsO',
  'admin'
);
