import Section from './Section';
import { VEHICLES, BOOKING_WINDOWS } from '../data/parkData';

export default function VehiclesSection() {
  return (
    <Section
      id="vehicles"
      eyebrow="Vehicles & Booking Windows"
      title="Gypsy vs Canter"
      intro="Two vehicle types operate in the reserve. Choice of vehicle shapes not just comfort and cost, but which zones you can enter."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {VEHICLES.map((v) => (
          <article key={v.name} className="rounded-sm border border-hairline bg-white p-7">
            <h3 className="font-serif text-xl text-forest">{v.name}</h3>
            <dl className="mt-5 space-y-3 border-y border-hairline py-5 text-sm">
              <div>
                <dt className="text-xs uppercase tracking-wide text-sand">Capacity</dt>
                <dd className="mt-0.5 text-slate-body">{v.capacity}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wide text-sand">Zone Access</dt>
                <dd className="mt-0.5 text-slate-body">{v.zones}</dd>
              </div>
            </dl>
            <ul className="mt-5 space-y-2.5">
              {v.character.map((point) => (
                <li key={point} className="flex gap-3 text-sm leading-relaxed text-slate-body">
                  <span className="mt-2 h-px w-4 shrink-0 bg-sand" />
                  {point}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-hairline pt-4 text-sm text-forest">
              <span className="font-medium">Best suited for:</span> {v.bestFor}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-12">
        <h3 className="font-serif text-xl text-forest">Booking Windows</h3>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {BOOKING_WINDOWS.map((w, i) => (
            <div key={w.title} className="border-t-2 border-sand pt-5">
              <p className="tnum text-xs font-medium text-sand">{String(i + 1).padStart(2, '0')}</p>
              <h4 className="mt-2 text-base font-medium text-forest">{w.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-body">{w.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
