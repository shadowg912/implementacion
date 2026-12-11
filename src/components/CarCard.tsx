import Link from "next/link";
import type { Car } from "@/data/cars";

interface CarCardProps {
  car: Car;
}

function cardClass(car: Car) {
  return `card-glass ${!car.available ? "opacity-80 grayscale" : ""}`;
}

export default function CarCard({ car }: CarCardProps) {
  return (
    <article className={cardClass(car)}>
      <Link href="#" className="block">
        <div className="relative h-48 overflow-hidden">
          <img
            src={car.image}
            alt={`${car.make} ${car.model}`}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute top-4 left-4 z-10">
            <span className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/90 backdrop-blur text-sm font-bold text-slate-900 shadow-md border border-white/40">
              {car.pricePerDay} {car.currency}
              <span className="text-xs font-medium text-slate-500">/ día</span>
            </span>
          </div>
          <div className="absolute top-4 right-4 z-10">
            {car.available ? (
              <span className="badge-available">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Disponible
              </span>
            ) : (
              <span className="badge-unavailable">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                Ocupado
              </span>
            )}
          </div>
        </div>

        <div className="p-5 pt-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-bold text-slate-900 tracking-tight">
              {car.year} {car.make} {car.model}
            </h3>
            <span className={`text-xs font-semibold uppercase tracking-wider ${
              car.available ? "text-emerald-600" : "text-slate-400"
            }`}>
              {car.available ? "Disponible" : "No disponible"}
            </span>
          </div>
          <p className="text-sm text-slate-600 mb-5 line-clamp-2">
            {car.description}
          </p>
          <div className="grid grid-cols-2 gap-2 mb-5">
            <div className="flex items-center gap-1.5 text-sm text-slate-500">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {car.seats} plazas
            </div>
            <div className="flex items-center gap-1.5 text-sm text-slate-500">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
              {car.transmission}
            </div>
          </div>
          <div className="flex items-center justify-between pt-4 border-t border-slate-100/50">
            <span className="text-lg font-bold text-blue-600">
              {car.pricePerDay} {car.currency} / día
            </span>
            <button
              disabled={!car.available}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                car.available
                  ? "bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-500/30 active:scale-[0.97]"
                  : "bg-slate-200 text-slate-400 cursor-not-allowed"
              }`}
            >
              {car.available ? "Reservar" : "No disponible"}
            </button>
          </div>
        </div>
      </Link>
    </article>
  );
}
