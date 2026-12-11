export default function CarsLoader() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
            <span className="skeleton h-10 w-3/4 block mx-auto" />
          </h2>
          <div className="w-16 h-1 bg-slate-200 rounded mx-auto mb-6 skeleton" />
          <p className="text-lg text-slate-400 max-w-2xl mx-auto skeleton h-6 w-3/4 block" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="card-glass animate-pulse">
              <div className="h-48 skeleton" />
              <div className="p-5 pt-4">
                <div className="h-6 skeleton w-3/4 mb-2" />
                <div className="h-4 skeleton w-1/2 mb-4" />
                <div className="grid grid-cols-2 gap-2 mb-5">
                  <div className="h-4 skeleton w-2/3" />
                  <div className="h-4 skeleton w-1/2" />
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-slate-100/50">
                  <div className="h-6 skeleton w-1/3" />
                  <div className="h-8 skeleton w-1/4 rounded-full" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
