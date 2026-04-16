import { data } from "@/data";

export default function Products() {
  return (
    <section className="py-16 md:py-24" id="products">
      <div className="max-w-6xl mx-auto px-4">
        <p className="section-label text-center mb-2">Каталог</p>
        <h2 className="text-2xl md:text-3xl font-extrabold text-center mb-2 tracking-tight">Ассортимент Bosch Rexroth</h2>
        <p className="text-text-light text-center mb-12 max-w-2xl mx-auto text-sm">
          Гидромоторы и гидронасосы для строительной, сельскохозяйственной, горнодобывающей и другой спецтехники
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {data.products.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded border border-border-light hover:border-gold/40 transition-all overflow-hidden flex flex-col group"
            >
              <div className="bg-surface border-b border-border-light p-6 flex items-center justify-center h-48">
                <img
                  src={p.image}
                  alt={`${p.type} Bosch Rexroth ${p.name}`}
                  className="max-h-36 object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-5 flex flex-col flex-1">
                <span className="text-xs font-bold text-gold uppercase tracking-widest">{p.type}</span>
                <h3 className="text-base font-bold mt-1.5 tracking-tight">Bosch Rexroth {p.name}</h3>
                <p className="text-sm text-text-light mt-1 flex-1 leading-relaxed">{p.description}</p>
                <p className="text-xs text-text-light mt-2 font-mono bg-surface px-2 py-1 rounded-sm">{p.specs}</p>
                <div className="mt-4 pt-3 border-t border-border-light flex items-center justify-between">
                  <span className="font-bold text-primary">{p.price}</span>
                  <span className="text-xs text-green-700 font-bold uppercase tracking-wide">В наличии</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-text-light mt-10 uppercase tracking-wide">
          Полный каталог — более 64 моделей. Поможем подобрать по характеристикам.
        </p>
      </div>
    </section>
  );
}
