import BrandMark from './BrandMark';

const NAV_LINKS = [
  { label: 'Book Inquiry', href: '#inquiry' },
  { label: 'About Ranthambore', href: '#about' },
  { label: 'Gypsy vs Canter', href: '#vehicles' },
  { label: 'Zones & Gates', href: '#zones' },
  { label: 'Timings', href: '#timings' },
  { label: 'Park Rules', href: '#rules' },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <a href="#top" className="flex shrink-0 items-center gap-3 text-forest">
          <BrandMark className="h-10 w-10 shrink-0" />
          <span className="font-serif text-lg font-semibold tracking-tight">Ranthambore Adventures</span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-slate-body transition-colors duration-200 hover:text-forest"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <span className="hidden items-center gap-2 rounded-full border border-hairline bg-sand-faint px-3 py-1.5 text-xs font-medium text-forest md:inline-flex">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-700" />
          Advance &amp; Tatkal Assistance
        </span>
      </div>

      <nav className="flex items-center gap-5 overflow-x-auto border-t border-hairline px-6 py-2.5 lg:hidden">
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href} className="shrink-0 text-xs text-slate-body hover:text-forest">
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
