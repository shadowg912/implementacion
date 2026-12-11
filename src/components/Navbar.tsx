import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/30">
              RC
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">
              Rent<span className="text-blue-600">ACar</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link href="#catalogo" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
              Catálogo
            </Link>
            <Link href="#como-funciona" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
              Cómo funciona
            </Link>
            <Link href="#contacto" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
              Contacto
            </Link>
            <Link href="#" className="btn-primary">
              Reservar ahora
            </Link>
          </div>

          <div className="md:hidden">
            <button className="text-slate-600 hover:text-blue-600 transition-colors">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
