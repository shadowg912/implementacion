export default function Hero() {
  return (
    <section className="relative h-[90vh] w-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1494976388531-d1058494cba5?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 via-slate-900/40 to-transparent" />
        <div
          className="absolute top-[20%] left-[10%] w-[40%] h-[40%] rounded-full bg-blue-500/20 blur-[120px] mix-blend-screen"
        />
        <div
          className="absolute bottom-[20%] right-[10%] w-[40%] h-[40%] rounded-full bg-cyan-400/20 blur-[120px] mix-blend-screen"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center h-full text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 text-xs font-semibold mb-8 animate-fade-in delay-100">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          Flota disponible en España
        </div>

        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-extrabold text-white mb-6 tracking-tight leading-tight animate-fade-in delay-200">
          Alquila el coche ideal<br />
          <span className="text-gradient">para tu próximo viaje</span>
        </h1>

        <p className="text-lg sm:text-xl text-slate-200 mb-10 max-w-2xl mx-auto font-light leading-relaxed animate-fade-in delay-300">
          Flota moderna, precios transparentes y recogida en los principales
          aeropuertos y ciudades de España. Reserva en minutos y paga al recoger.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in delay-400">
          <button className="btn-primary text-lg px-8 py-4">
            Ver catálogo de coches
          </button>
          <button className="btn-ghost text-lg px-8 py-4">
            Llámanos: +34 900 00 00 00
          </button>
        </div>
      </div>
    </section>
  );
}
