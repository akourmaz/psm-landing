import { data } from "@/data";

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-white/60 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-3">{data.company.name}</h3>
            <p className="text-xs leading-relaxed">
              Торговая компания, работающая на рынке с 2010 г. Поставки гидромоторов, гидронасосов и запчастей для спецтехники.
            </p>
          </div>

          {/* Contacts */}
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-3">Контакты</h4>
            <ul className="space-y-2 text-xs">
              {data.contacts.phones.map((p) => (
                <li key={p.raw}>
                  <a href={`tel:${p.raw}`} className="hover:text-white transition-colors">{p.number}</a>
                </li>
              ))}
              {data.contacts.emails.map((e) => (
                <li key={e}>
                  <a href={`mailto:${e}`} className="hover:text-white transition-colors">{e}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Schedule */}
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-3">Режим работы</h4>
            <p className="text-xs">{data.contacts.schedule.weekdays}</p>
            <p className="text-xs mt-1">{data.contacts.schedule.weekend}</p>
          </div>

          {/* Guarantees */}
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-3">Гарантии</h4>
            <ul className="text-xs space-y-1.5">
              <li className="flex items-start gap-2"><span className="w-1 h-1 bg-gold rounded-full mt-1.5 flex-shrink-0"></span>Гарантия 12 месяцев</li>
              <li className="flex items-start gap-2"><span className="w-1 h-1 bg-gold rounded-full mt-1.5 flex-shrink-0"></span>14 дней на возврат</li>
              <li className="flex items-start gap-2"><span className="w-1 h-1 bg-gold rounded-full mt-1.5 flex-shrink-0"></span>Гарантийный и постгарантийный ремонт</li>
              <li className="flex items-start gap-2"><span className="w-1 h-1 bg-gold rounded-full mt-1.5 flex-shrink-0"></span>Продукция соответствует ISO и ГОСТ</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-white/40">
          <span>{data.company.name} © 2010–{new Date().getFullYear()}. Все права защищены.</span>
          <span>Внутренний прототип — не для публикации</span>
        </div>
      </div>
    </footer>
  );
}
