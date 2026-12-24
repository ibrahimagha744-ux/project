import Section from './Section';

const FACTS = [
  { label: 'Reserve Area', value: '1,334 sq km' },
  { label: 'Safari Zones', value: '10 (5 core + 5 buffer)' },
  { label: 'Established', value: '1955 (Project Tiger, 1973)' },
  { label: 'Shift Duration', value: 'Approx. 3.5 hours' },
];

export default function AboutSection() {
  return (
    <Section
      id="about"
      eyebrow="About the Reserve"
      title="Ranthambore National Park"
      intro="Once the hunting grounds of the Jaipur royal family, Ranthambore is today one of India's most celebrated tiger habitats — a landscape of rocky ridges, seasonal lakes, and the ruins of a hilltop fort."
    >
      <div className="grid gap-10 md:grid-cols-[1.2fr_1fr] md:gap-16">
        <div className="space-y-5 text-base leading-relaxed text-slate-body">
          <p>
            Located near Sawai Madhopur in eastern Rajasthan, the reserve wraps itself around the
            formidable Ranthambore Fort and its surrounding hills. Padam Talao, Rajbagh Talao and Malik
            Talao — the three great lakes of the park — draw tigers, sambar, and crocodiles through the dry
            months, making them the reserve's most productive wildlife corridors.
          </p>
          <p>
            The forest is a rare mix of dry deciduous woodland, open grassland, and permanent waterholes.
            Beyond the tiger, the reserve supports leopards, sloth bears, striped hyenas, nilgai, and over
            300 recorded bird species. Sightings are never guaranteed, but the terrain — open lakesides and
            broken scrub — makes Ranthambore one of the most rewarding tiger reserves in India to explore.
          </p>
          <p>
            Safaris operate in two daily shifts, morning and afternoon, in open 4x4 Gypsys and 20-seater
            Canters across ten demarcated zones. Every permit is issued by the Rajasthan Forest Department's
            computerized system; our desk assists with coordination, timing, and transparent planning.
          </p>
        </div>

        <dl className="divide-y divide-hairline border-y border-hairline">
          {FACTS.map((fact) => (
            <div key={fact.label} className="flex items-baseline justify-between gap-4 py-4">
              <dt className="text-sm text-slate-body">{fact.label}</dt>
              <dd className="tnum text-sm font-medium text-forest">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
