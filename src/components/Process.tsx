import { data } from "@/data";

export default function Process() {
  return (
    <section className="py-16 md:py-24 border-b border-border-light" id="process">
      <div className="max-w-6xl mx-auto px-4">
        <p className="section-label text-center mb-2">Процесс</p>
        <h2 className="text-2xl md:text-3xl font-extrabold text-center mb-12 tracking-tight">Как работаем</h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-0 divide-x divide-border-light">
          {data.process.map((item) => (
            <div key={item.step} className="relative flex flex-col items-center text-center px-6 py-4">
              <span className="w-10 h-10 rounded-sm bg-primary text-white flex items-center justify-center text-sm font-bold mb-4 tracking-wide">
                0{item.step}
              </span>
              <h3 className="font-bold text-sm mb-1 tracking-tight">{item.title}</h3>
              <p className="text-xs text-text-light leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
