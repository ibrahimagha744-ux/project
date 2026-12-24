import { type ReactNode } from 'react';

interface SectionProps {
  id?: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
  className?: string;
}

export default function Section({ id, eyebrow, title, intro, children, className = '' }: SectionProps) {
  return (
    <section id={id} className={`scroll-mt-24 border-t border-hairline ${className}`}>
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-sand">{eyebrow}</p>
          <h2 className="mt-3 font-serif text-3xl leading-tight text-forest md:text-4xl">{title}</h2>
          {intro && <p className="mt-4 text-base leading-relaxed text-slate-body">{intro}</p>}
        </div>
        <div className="mt-10 md:mt-14">{children}</div>
      </div>
    </section>
  );
}
