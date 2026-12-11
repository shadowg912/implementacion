import { CARS } from "@/data/cars";
import CarCard from "@/components/CarCard";

export default function CarsSection() {
  const availableCars = CARS.filter((car) => car.available);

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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {availableCars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>

        {availableCars.length === 0 && (
          <div className="text-center py-20 animate-fade-in">
            <p className="text-slate-600">No hay coches disponibles en este momento.</p>
          </div>
        )}
      </div>
    </section>
  );
}
