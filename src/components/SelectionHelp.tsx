export default function SelectionHelp() {
  return (
    <section className="bg-primary text-white py-16 md:py-20" id="selection">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <p className="text-gold text-xs font-bold uppercase tracking-widest mb-3">Подбор оборудования</p>
        <h2 className="text-2xl md:text-3xl font-extrabold mb-4 tracking-tight">Поможем подобрать под вашу технику</h2>
        <p className="text-white/60 max-w-2xl mx-auto mb-10 text-sm leading-relaxed">
          Не уверены, какой гидромотор или гидронасос нужен?
          Назовите модель техники и условия эксплуатации — подберём оптимальный вариант
          по характеристикам, мощности, КПД и давлению.
        </p>

        <div className="grid sm:grid-cols-3 gap-px max-w-3xl mx-auto text-left bg-white/10 rounded overflow-hidden">
          <div className="bg-primary p-6">
            <span className="text-gold text-2xl font-extrabold">01</span>
            <div className="w-8 h-px bg-gold/40 mt-2 mb-3"></div>
            <p className="text-sm text-white/70 leading-relaxed">Сообщите модель техники или задачу</p>
          </div>
          <div className="bg-primary p-6">
            <span className="text-gold text-2xl font-extrabold">02</span>
            <div className="w-8 h-px bg-gold/40 mt-2 mb-3"></div>
            <p className="text-sm text-white/70 leading-relaxed">Наш инженер подберёт подходящий агрегат</p>
          </div>
          <div className="bg-primary p-6">
            <span className="text-gold text-2xl font-extrabold">03</span>
            <div className="w-8 h-px bg-gold/40 mt-2 mb-3"></div>
            <p className="text-sm text-white/70 leading-relaxed">Получите КП с ценой и сроком поставки</p>
          </div>
        </div>
      </div>
    </section>
  );
}
