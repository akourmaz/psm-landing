import { data } from "@/data";
import CallbackForm from "@/components/CallbackForm";

export default function FinalCTA() {
  const phone = data.contacts.phones[0];
  return (
    <section className="bg-primary text-white py-16 md:py-24" id="contact">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <p className="text-gold text-xs font-bold uppercase tracking-widest mb-3">Свяжитесь с нами</p>
        <h2 className="text-2xl md:text-3xl font-extrabold mb-4 tracking-tight">
          Нужен гидромотор или гидронасос Bosch Rexroth?
        </h2>
        <p className="text-white/50 mb-10 max-w-xl mx-auto text-sm leading-relaxed">
          Позвоните — поможем подобрать, назовём цену и сроки. Или оставьте номер — перезвоним.
        </p>

        {/* Phone */}
        <a
          href={`tel:${phone.raw}`}
          className="inline-flex items-center gap-2.5 bg-accent hover:bg-accent-hover transition-colors text-white font-bold text-xl px-12 py-5 rounded mb-10"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          {phone.number}
        </a>

        {/* Callback form */}
        <div className="flex justify-center">
          <CallbackForm variant="hero" />
        </div>

        {/* Social */}
        <div className="mt-10 flex justify-center gap-3">
          {data.contacts.social.map((s) => (
            <a
              key={s.platform}
              href={s.url}
              className="inline-flex items-center gap-2 border border-white/15 hover:border-white/30 transition-colors text-white/70 hover:text-white text-xs font-medium px-4 py-2.5 rounded"
            >
              {s.platform === "vk" && (
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M15.684 0H8.316C1.592 0 0 1.592 0 8.316v7.368C0 22.408 1.592 24 8.316 24h7.368C22.408 24 24 22.408 24 15.684V8.316C24 1.592 22.408 0 15.684 0zm3.692 17.123h-1.744c-.66 0-.862-.523-2.049-1.724-1.033-1.005-1.49-1.142-1.744-1.142-.356 0-.458.102-.458.593v1.575c0 .424-.135.678-1.253.678-1.846 0-3.896-1.118-5.335-3.202C4.624 10.857 4.03 8.57 4.03 8.096c0-.254.102-.491.593-.491h1.744c.44 0 .61.203.78.678.864 2.49 2.303 4.675 2.896 4.675.22 0 .322-.102.322-.66V9.721c-.068-1.186-.695-1.287-.695-1.71 0-.204.17-.407.44-.407h2.744c.372 0 .508.203.508.643v3.473c0 .372.17.508.271.508.22 0 .407-.136.813-.542 1.254-1.406 2.15-3.574 2.15-3.574.119-.254.322-.491.762-.491h1.744c.525 0 .643.27.525.643-.22 1.017-2.354 4.031-2.354 4.031-.186.305-.254.44 0 .78.186.254.796.78 1.203 1.253.746.864 1.322 1.59 1.475 2.083.17.508-.085.77-.627.77z" />
                </svg>
              )}
              {s.platform === "max" && (
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <rect width="24" height="24" rx="4" fill="currentColor" fillOpacity="0.3" />
                  <text x="12" y="16" textAnchor="middle" fontSize="10" fontWeight="bold" fill="currentColor">M</text>
                </svg>
              )}
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
