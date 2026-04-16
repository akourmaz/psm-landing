import { data } from "@/data";

export default function WhyUs() {
  return (
    <section className="py-16 md:py-24" id="why-us">
      <div className="max-w-6xl mx-auto px-4">
        <p className="section-label text-center mb-2">Преимущества</p>
        <h2 className="text-2xl md:text-3xl font-extrabold text-center mb-2 tracking-tight">Почему выбирают нас</h2>
        <p className="text-text-light text-center mb-12 max-w-2xl mx-auto text-sm">
          {data.company.name} — надёжный поставщик оригинальной гидравлики Bosch Rexroth с 2010 года
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.services.map((service, i) => (
            <div key={i} className="flex items-start gap-3 p-5 bg-white border border-border-light rounded hover:border-gold/40 transition-colors">
              <span className="w-5 h-5 mt-0.5 flex-shrink-0 flex items-center justify-center">
                <svg className="w-4 h-4 text-gold" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
              </span>
              <span className="text-text font-medium text-sm">{service}</span>
            </div>
          ))}
        </div>

        {/* Geography */}
        <div className="mt-14 text-center">
          <p className="section-label mb-3">География поставок</p>
          <h3 className="font-bold text-lg mb-4 tracking-tight">Доставляем по всей России</h3>
          <div className="flex flex-wrap justify-center gap-2">
            {data.geography.cities.map((city) => (
              <span key={city} className="bg-surface border border-border-light text-primary text-xs font-medium px-3 py-1.5 rounded-sm">
                {city}
              </span>
            ))}
            <span className="bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-sm uppercase tracking-wide">
              и все города РФ
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
