import BrandMark from './BrandMark';

export default function Footer() {
  return (
    <footer className="border-t border-hairline">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-start">
          <div>
            <div className="flex items-center gap-3">
              <BrandMark className="h-10 w-10 shrink-0" />
              <p className="font-serif text-lg font-semibold text-forest">Ranthambore Adventures</p>
            </div>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-body">
              Independent safari assistance and coordination desk. Not affiliated with the official Rajasthan
              Forest Department portal. Government permit fees, vehicle charges, and service fees are shared
              transparently on WhatsApp prior to confirmation.
            </p>
          </div>
          <div className="text-sm text-slate-body md:text-right">
            <p>Sawai Madhopur, Rajasthan</p>
            <p className="mt-1 tnum">WhatsApp: +91 80056 25415</p>
            <p className="mt-4 text-xs text-sand">&copy; {new Date().getFullYear()} Ranthambore Adventures</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
