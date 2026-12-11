import type { Car } from "@/lib/db";
import { getCars } from "@/lib/db";
import { CARS } from "@/data/cars";
import CarCard from "@/components/CarCard";

export default async function CarsSection() {
  let cars: Car[] = await getCars();
  let usingFallback = false;

  // Fallback a datos estáticos si la BD no está configurada o no devolvió datos
  if (cars.length === 0) {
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
