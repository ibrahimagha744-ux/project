import Section from './Section';
import { TIMINGS, MONSOON_NOTE, CLOSURE_RULE } from '../data/parkData';

export default function TimingsSection() {
  return (
    <Section
      id="timings"
      eyebrow="Timings & Closures"
      title="Seasonal Safari Timings"
      intro="Shift timings shift with the seasons and sunrise. Every safari lasts approximately 3 hours 30 minutes."
    >
      <div className="overflow-x-auto rounded-sm border border-hairline bg-white">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead>
            <tr className="border-b border-hairline bg-sand-faint">
              <th className="px-6 py-4 text-xs font-medium uppercase tracking-wide text-slate-body">Period</th>
              <th className="px-6 py-4 text-xs font-medium uppercase tracking-wide text-slate-body">Morning Shift</th>
              <th className="px-6 py-4 text-xs font-medium uppercase tracking-wide text-slate-body">Afternoon Shift</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {TIMINGS.map((row) => (
              <tr key={row.period} className="transition-colors duration-150 hover:bg-sand-faint/60">
                <td className="px-6 py-4 font-medium text-forest tnum">{row.period}</td>
                <td className="px-6 py-4 text-slate-body tnum">{row.morning}</td>
                <td className="px-6 py-4 text-slate-body tnum">{row.afternoon}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-sm border-l-2 border-sand bg-sand-faint px-6 py-5">
          <p className="text-sm leading-relaxed text-slate-body">{MONSOON_NOTE}</p>
        </div>
        <div className="rounded-sm border-l-2 border-forest bg-sand-faint px-6 py-5">
          <p className="text-xs font-medium uppercase tracking-wide text-forest">Weekly Closure Rule</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-body">{CLOSURE_RULE}</p>
        </div>
      </div>
    </Section>
  );
}
