interface HeroProps {
  onCtaClick: () => void;
}

const TRUST_HIGHLIGHTS = [
  'Official Permit Coordination',
  'Core & Buffer Zone Guidance',
  'Morning & Afternoon Shifts',
];

export default function Hero({ onCtaClick }: HeroProps) {
  return (
    <div id="top" className="scroll-mt-24 py-16 md:py-24">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-sand">Ranthambore Adventures · National Park Desk</p>
      <h1 className="mt-4 font-serif text-4xl leading-[1.15] text-forest md:text-5xl">
        Ranthambore Tiger Reserve Safari Desk
      </h1>
      <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-body md:text-lg">
        We assist travellers with safari permit inquiries, vehicle selection, and zone planning across all ten
        zones of the reserve. Submit your details and our coordination desk confirms availability and
        transparent pricing directly on WhatsApp — no hidden charges.
      </p>

      <ul className="mt-8 space-y-3 border-t border-hairline pt-8">
        {TRUST_HIGHLIGHTS.map((item) => (
          <li key={item} className="flex items-center gap-3 text-sm font-medium text-forest">
            <span className="h-px w-6 bg-sand" />
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-10 flex items-center gap-8">
        <button
          onClick={onCtaClick}
          className="rounded-sm bg-forest px-8 py-3.5 text-sm font-medium text-cream transition-colors duration-200 hover:bg-forest-soft"
        >
          Request Safari Slot
        </button>
        <p className="tnum hidden text-sm text-slate-body sm:block">+91 80056 25415</p>
      </div>

      <div className="mt-12 hidden max-w-xl lg:block">
        <div className="aspect-[16/9] w-full overflow-hidden rounded-sm border border-hairline">
          <img
            src="https://images.pexels.com/photos/27960753/pexels-photo-27960753.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            alt="Bengal tiger prowling through grasslands at Ranthambhore Fort"
            className="h-full w-full object-cover"
            loading="eager"
          />
        </div>
        <p className="mt-3 text-xs tracking-wide text-sand">
          Royal Bengal Tiger — Ranthambore Tiger Reserve, Sawai Madhopur
        </p>
      </div>
    </div>
  );
}
