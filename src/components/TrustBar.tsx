import { data } from "@/data";

export default function TrustBar() {
  return (
    <section className="bg-white border-y border-border-light py-10">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0 divide-x divide-border-light text-center">
          {data.trust.map((item, i) => (
            <div key={i} className="flex flex-col items-center px-4">
              <span className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight">{item.metric}</span>
              <span className="text-xs font-bold text-text uppercase tracking-widest mt-2">{item.label}</span>
              <span className="text-xs text-text-light mt-0.5">{item.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
