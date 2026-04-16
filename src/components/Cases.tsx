import { data } from "@/data";

export default function Cases() {
  return (
    <section className="bg-surface border-y border-border-light py-16" id="cases">
      <div className="max-w-6xl mx-auto px-4">
        <p className="section-label text-center mb-2">Опыт</p>
        <h2 className="text-2xl md:text-3xl font-extrabold text-center mb-2 tracking-tight">Примеры работ</h2>
        <p className="text-text-light text-center mb-12 text-sm">Несколько проектов из нашего опыта</p>

        <div className="grid sm:grid-cols-3 gap-5">
          {data.cases.map((c, i) => (
            <div key={i} className="bg-white border border-border-light rounded overflow-hidden">
              <div className="h-1 bg-gold"></div>
              <div className="p-6">
                <h3 className="font-bold text-sm mb-2 tracking-tight">{c.title}</h3>
                <p className="text-xs text-text-light leading-relaxed">{c.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
