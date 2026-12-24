import Section from './Section';
import { CORE_ZONES, BUFFER_ZONES, type Zone } from '../data/parkData';

function ZoneTable({ title, note, zones }: { title: string; note: string; zones: Zone[] }) {
  return (
    <article className="rounded-sm border border-hairline bg-white">
      <div className="border-b border-hairline px-6 py-5">
        <h3 className="font-serif text-xl text-forest">{title}</h3>
        <p className="mt-1 text-sm text-slate-body">{note}</p>
      </div>
      <ul className="divide-y divide-hairline">
        {zones.map((zone) => (
          <li key={zone.number} className="grid grid-cols-[2.5rem_1fr] items-baseline gap-4 px-6 py-4">
            <span className="tnum font-serif text-lg text-sand">{zone.number}</span>
            <div>
              <p className="text-sm font-medium text-forest">{zone.name}</p>
              <p className="mt-0.5 text-sm leading-relaxed text-slate-body">{zone.highlights}</p>
            </div>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function ZonesSection() {
  return (
    <Section
      id="zones"
      eyebrow="Zones & Entry Gates"
      title="Core Zones vs Buffer Zones"
      intro="The reserve is divided into ten safari zones. Zones 1–5 form the core, entered through Singh Dwar; Zones 6–10 are buffer zones, each entered through its own separate gate."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <ZoneTable
          title="Core Zones (1–5)"
          note="Entry via Singh Dwar / Sherpur Gate"
          zones={CORE_ZONES}
        />
        <ZoneTable
          title="Buffer Zones (6–10)"
          note="Separate entry gates per zone"
          zones={BUFFER_ZONES}
        />
      </div>

      <div className="mt-8 rounded-sm border-l-2 border-sand bg-sand-faint px-6 py-5">
        <p className="text-sm leading-relaxed text-slate-body">
          <span className="font-medium text-forest">Zone allocation disclaimer:</span> final zone allocation
          is controlled by the Rajasthan Forest Department's computerized permit system and cannot be altered
          at the gate. Your preferred zone is a request at the time of booking, not a guarantee.
        </p>
      </div>
    </Section>
  );
}
