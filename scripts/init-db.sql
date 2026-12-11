-- Ejecuta este script en tu base de datos de filess.io (psql o cualquier cliente SQL)
-- para crear la tabla y cargar los coches de ejemplo.

CREATE TABLE IF NOT EXISTS cars (
  id SERIAL PRIMARY KEY,
  make TEXT NOT NULL,
  model TEXT NOT NULL,
  year INTEGER NOT NULL,
  price_per_day INTEGER NOT NULL,
  currency TEXT DEFAULT 'EUR',
  image TEXT NOT NULL,
  fuel TEXT NOT NULL,
  transmission TEXT NOT NULL,
  seats INTEGER NOT NULL,
  doors INTEGER NOT NULL,
  air_conditioning BOOLEAN DEFAULT TRUE,
  available BOOLEAN DEFAULT TRUE,
  location TEXT NOT NULL,
  description TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO cars (make, model, year, price_per_day, currency, image, fuel, transmission, seats, doors, air_conditioning, available, location, description) VALUES
('Toyota', 'Corolla', 2023, 35, 'EUR', 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&q=80', 'Gasolina', 'Manual', 5, 5, TRUE, TRUE, 'Madrid - Aeropuerto', 'Compacto, eficiente y ideal para la ciudad.'),
('Volkswagen', 'Golf', 2023, 42, 'EUR', 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80', 'Diésel', 'Manual', 5, 5, TRUE, TRUE, 'Barcelona - Centro', 'Equilibrio perfecto entre espacio y comodidad.'),
('BMW', 'Serie 3', 2024, 75, 'EUR', 'https://images.unsplash.com/photo-1555215695-3004980ad9a0?w=800&q=80', 'Gasolina', 'Automático', 5, 4, TRUE, TRUE, 'Madrid - Centro', 'Lujo y prestaciones para viajes de negocios.'),
('Mercedes-Benz', 'Clase C', 2024, 85, 'EUR', 'https://images.unsplash.com/photo-1617646778168-4e8ad7989f8f?w=800&q=80', 'Diésel', 'Automático', 5, 4, TRUE, TRUE, 'Barcelona - Aeropuerto', 'Elegancia y confort en cada kilómetro.'),
('Fiat', '500', 2023, 28, 'EUR', 'https://images.unsplash.com/photo-1624104402557-c67de58f611e?w=800&q=80', 'Gasolina', 'Manual', 4, 3, TRUE, FALSE, 'Valencia - Centro', 'Pequeño, ágil y perfecto para aparcar en cualquier sitio.'),
('Audi', 'Q5', 2024, 95, 'EUR', 'https://images.unsplash.com/photo-1563190743273-71f4a2a86e56?w=800&q=80', 'Diésel', 'Automático', 5, 5, TRUE, TRUE, 'Sevilla - Aeropuerto', 'SUV familiar con espacio para todo el equipaje.'),
('Tesla', 'Model 3', 2024, 80, 'EUR', 'https://images.unsplash.com/photo-1560958089-b8a2040a9ee6?w=800&q=80', 'Eléctrico', 'Automático', 5, 4, TRUE, TRUE, 'Madrid - Aeropuerto', 'Cero emisiones y máxima tecnología al volante.'),
('Renault', 'Clio', 2023, 32, 'EUR', 'https://images.unsplash.com/photo-1589548012181-cbf591b91011?w=800&q=80', 'Gasolina', 'Manual', 5, 5, TRUE, TRUE, 'Barcelona - Centro', 'Económico y fiable para tu día a día.'),
('Hyundai', 'i20', 2023, 30, 'EUR', 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80', 'Gasolina', 'Manual', 5, 5, TRUE, TRUE, 'Málaga - Aeropuerto', 'Úrbano ágil con bajo consumo y tecnología de conectividad.'),
('Peugeot', '208', 2024, 38, 'EUR', 'https://images.unsplash.com/photo-1567794822738-ab084a46e092?w=800&q=80', 'Eléctrico', 'Automático', 5, 5, TRUE, TRUE, 'Valencia - Aeropuerto', 'Eléctrico compacto con diseño moderno y gran eficiencia.'),
('Seat', 'León', 2023, 45, 'EUR', 'https://images.unsplash.com/photo-1583128253210-3ada3179f66b?w=800&q=80', 'Gasolina', 'Manual', 5, 5, TRUE, TRUE, 'Madrid - Centro', 'Deportivo y práctico, ideal para escapadas de fin de semana.'),
('Nissan', 'Qashqai', 2024, 55, 'EUR', 'https://images.unsplash.com/photo-1549434630-2619535eea42?w=800&q=80', 'Híbrido', 'Automático', 5, 5, TRUE, TRUE, 'Sevilla - Centro', 'SUV compacto con tecnología híbrida y mucho espacio interior.'),
('Ford', 'Focus', 2023, 40, 'EUR', 'https://images.unsplash.com/photo-1587690154224-42559c676f1a?w=800&q=80', 'Diésel', 'Manual', 5, 5, TRUE, TRUE, 'Bilbao - Aeropuerto', 'Familiar equilibrado, cómodo para trayectos largos.'),
('Opel', 'Corsa', 2023, 29, 'EUR', 'https://images.unsplash.com/photo-1606570066313-5777177966b3?w=800&q=80', 'Gasolina', 'Manual', 5, 5, TRUE, TRUE, 'Alicante - Centro', 'Compacto económico con buena habitabilidad para su tamaño.'),
('Citroën', 'C3', 2024, 33, 'EUR', 'https://images.unsplash.com/photo-1556228578-0d85b5f0a766?w=800&q=80', 'Gasolina', 'Manual', 5, 5, TRUE, TRUE, 'Granada - Centro', 'Cómodo y versátil, perfecto para moverse por la ciudad.');
