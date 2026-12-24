import { useState } from 'react';
import Section from './Section';

const RULE_GROUPS = [
  {
    title: 'ID & Reporting',
    items: [
      'Original government photo ID used during booking (Aadhaar, Passport, Voter ID, or Driving Licence) is mandatory at the gate.',
      'Report 30–45 minutes before your shift time for permit verification and vehicle allotment.',
      'Permits are non-transferable — the name on the permit must match the ID carried.',
    ],
  },
  {
    title: 'Conduct Inside the Reserve',
    items: [
      'Never step down from the Gypsy or Canter at any point inside the forest.',
      'Maintain strict silence; loud talking, music, and phone speakers are prohibited.',
      'Do not feed, call out to, or approach wild animals; vehicles must maintain a minimum 20m distance from wildlife and 50m between vehicles, per NTCA norms.',
      'Camera flash is strictly prohibited.',
      'Smoking, matchsticks, lighters, alcohol, and littering or plastics are banned inside the reserve.',
      'Wear muted, earthy tones — olive, khaki, brown. Avoid bright neon colours and strong perfumes.',
    ],
  },
];

export default function RulesSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section
      id="rules"
      eyebrow="Mandatory Guidelines"
      title="Forest Department Rules"
      intro="These rules are enforced across the reserve. Every visitor is expected to comply fully — violations can end the safari and attract penalties."
    >
      <div className="divide-y divide-hairline border-y border-hairline">
        {RULE_GROUPS.map((group, i) => {
          const isOpen = open === i;
          return (
            <div key={group.title}>
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors duration-150 hover:text-forest"
                aria-expanded={isOpen}
              >
                <span className="flex items-baseline gap-4">
                  <span className="tnum text-sm text-sand">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-serif text-xl text-forest">{group.title}</span>
                </span>
                <span className="text-xl leading-none text-sand" aria-hidden>
                  {isOpen ? '−' : '+'}
                </span>
              </button>
              <div
                className={`grid overflow-hidden transition-all duration-300 ease-out ${
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <ul className="min-h-0 space-y-3 pb-6">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-slate-body">
                      <span className="mt-2 h-px w-4 shrink-0 bg-sand" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
