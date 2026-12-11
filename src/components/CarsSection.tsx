import type { Car } from "@/lib/db";
import { getCars } from "@/lib/db";
import { CARS } from "@/data/cars";
import CarCard from "@/components/CarCard";

export default async function CarsSection() {
  let cars: Car[] = [];
  let error: string | null = null;
  let usingFallback = false;

  try {
    cars = await getCars();
  } catch (err) {
    console.error("Error cargando coches desde la base de datos:", err);
    error = err instanceof Error ? err.message : "No se pudo conectar con la base de datos.";
    // Fallback a datos estáticos de demostración
    cars = CARS;
    usingFallback = true;
  }

  const availableCars = cars.filter((car) => car.available);

  return (
    <section className="py-24" id="catalogo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight animate-fade-in delay-100">
            Nuestro catálogo
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded mx-auto mb-6 animate-fade-in delay-200" />
          <p className="text-lg text-slate-600 max-w-2xl mx-auto font-light leading-relaxed animate-fade-in delay-300">
            Elige el coche que mejor se adapta a tu viaje. Todos nuestros vehículos son
            recientes, revisados y listos para conducir.
          </p>
        </div>

        {/* Fallback notice when DB is unavailable */}
        {usingFallback && (
          <div className="mb-8 animate-fade-in delay-100">
            <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-sm font-medium max-w-md mx-auto">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Usando datos de demostración. Conecta tu base de datos para ver el catálogo en vivo.
            </div>
          </div>
        )}

        {error && !usingFallback && cars.length === 0 && (
          <div className="text-center py-20 animate-fade-in">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">
              No se pudo cargar el catálogo
            </h3>
            <p className="text-slate-600 max-w-md mx-auto">{error}</p>
            <p className="text-sm text-slate-500 mt-3">
              Asegúrate de que la base de datos esté accesible y de haber ejecutado
              <code className="text-blue-600">scripts/init-db.sql</code>.
            </p>
          </div>
        )}

        {cars.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {availableCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        )}

        {cars.length > 0 && availableCars.length === 0 && (
          <div className="text-center py-20 animate-fade-in">
            <p className="text-slate-600">No hay coches disponibles en este momento.</p>
          </div>
        )}
      </div>
    </section>
  );
}
