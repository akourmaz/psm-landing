import { data } from "@/data";
import CallbackForm from "@/components/CallbackForm";

export default function Hero() {
  const phone = data.contacts.phones[0];
  return (
    <section className="bg-primary text-white">
      {/* Top bar */}
      <div className="bg-primary-dark border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-sm">
          <span className="font-bold tracking-widest uppercase text-xs text-white/90">{data.company.name}</span>
          <div className="flex items-center gap-6">
            <span className="text-white/50 text-xs tracking-wide">{data.contacts.schedule.weekdays}</span>
            <a href={`tel:${phone.raw}`} className="font-semibold text-gold hover:text-gold-light transition-colors tracking-wide">
              {phone.number}
            </a>
          </div>
        </div>
      </div>

      {/* Hero content */}
      <div className="max-w-6xl mx-auto px-4 py-14 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: text + CTA */}
          <div>
            <p className="section-label text-gold mb-4">
              Bosch Rexroth — оригинальная продукция
            </p>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight mb-5 tracking-tight">
              Гидромоторы и гидронасосы для спецтехники
            </h1>
            <p className="text-base text-white/70 mb-8 max-w-lg leading-relaxed">
              Поставляем оригинальную продукцию Bosch Rexroth. Помогаем подобрать под вашу технику, даём гарантию 12 месяцев и сервис.
            </p>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-x-6 gap-y-2 mb-10 text-xs text-white/50 uppercase tracking-wide font-medium">
              <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-gold rounded-full inline-block"></span>С 2010 года на рынке</span>
              <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-gold rounded-full inline-block"></span>64+ моделей в наличии</span>
              <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-gold rounded-full inline-block"></span>Доставка по России</span>
              <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-gold rounded-full inline-block"></span>Гарантия и сервис</span>
            </div>

            {/* Phone CTA */}
            <div className="mb-8">
              <a
                href={`tel:${phone.raw}`}
                className="inline-flex items-center gap-2.5 bg-accent hover:bg-accent-hover transition-colors text-white font-bold text-lg px-10 py-4 rounded"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                {phone.number}
              </a>
            </div>

            {/* Callback form */}
            <div>
              <p className="text-xs text-white/40 mb-2 uppercase tracking-wide">Или оставьте номер — перезвоним:</p>
              <CallbackForm variant="hero" />
            </div>
          </div>

          {/* Right: product image */}
          <div className="hidden md:flex justify-center">
            <div className="relative">
              <div className="absolute -inset-6 border border-white/10 rounded" />
              <div className="absolute -inset-3 bg-white/5 rounded" />
              <img
                src="/images/products/a6vm-80.jpg"
                alt="Гидромотор Bosch Rexroth A6VM 80"
                className="relative w-80 h-80 object-contain drop-shadow-2xl"
              />
              <div className="relative text-center mt-6">
                <p className="text-white/90 font-bold tracking-wide">Bosch Rexroth A6VM 80</p>
                <p className="text-white/40 text-xs uppercase tracking-widest mt-1">Аксиально-поршневой гидромотор</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
