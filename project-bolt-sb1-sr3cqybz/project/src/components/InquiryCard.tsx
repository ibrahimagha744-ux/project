import { useMemo, useState } from 'react';

const WHATSAPP_NUMBER = '918005625415';

interface FormState {
  name: string;
  phone: string;
  date: string;
  vehicle: string;
  shift: string;
  guests: string;
  consent: boolean;
}

const initialForm: FormState = {
  name: '',
  phone: '',
  date: '',
  vehicle: '6-Seater 4x4 Gypsy',
  shift: 'Morning Shift',
  guests: '2',
  consent: false,
};

const inputClass =
  'w-full rounded-sm border border-hairline bg-white px-3.5 py-2.5 text-sm text-forest placeholder:text-sand focus:border-forest focus:outline-none focus:ring-1 focus:ring-forest transition-colors duration-150';

const labelClass = 'block text-xs font-medium uppercase tracking-wide text-slate-body';

export default function InquiryCard() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [copied, setCopied] = useState(false);

  const summary = useMemo(() => {
    const lines = [
      'Ranthambore Safari Inquiry',
      '----------------------------',
      `Name (as on ID): ${form.name}`,
      `Mobile: +91 ${form.phone}`,
      `Preferred Date: ${form.date}`,
      `Vehicle: ${form.vehicle}`,
      `Shift: ${form.shift}`,
      `Guests: ${form.guests}`,
      '----------------------------',
      'Please confirm permit availability and total cost.',
    ];
    return lines.join('\n');
  }, [form]);

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 3) {
      next.name = 'Please enter your full name as printed on your ID.';
    }
    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
      next.phone = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (!form.date) {
      next.date = 'Select your preferred safari date.';
    } else {
      const chosen = new Date(form.date + 'T00:00:00');
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (chosen < today) {
        next.date = 'Choose a date from today onward.';
      } else if (chosen > new Date(today.getTime() + 90 * 24 * 60 * 60 * 1000)) {
        next.date = 'Advance permits open only up to 90 days ahead.';
      }
    }
    if (!form.consent) {
      next.consent = 'Please confirm before continuing.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleContinue = () => {
    if (!validate()) return;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summary)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const err = (msg?: string) =>
    msg ? <p className="mt-1.5 text-xs text-red-700">{msg}</p> : null;

  return (
    <div id="inquiry" className="scroll-mt-28 rounded-sm border border-hairline bg-white p-6 shadow-[0_1px_2px_rgba(26,36,33,0.04)] md:p-8">
      <h2 className="font-serif text-2xl text-forest">Request Safari Slot</h2>
      <p className="mt-1.5 text-sm text-slate-body">
        Share a few details and we will confirm availability on WhatsApp.
      </p>

      <form className="mt-7 space-y-5" onSubmit={(e) => e.preventDefault()} noValidate>
        <div>
          <label className={labelClass} htmlFor="name">Full Name as on Aadhaar *</label>
          <input
            id="name"
            type="text"
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            placeholder="e.g. Ananya Sharma"
            className={`mt-2 ${inputClass}`}
          />
          <p className="mt-1.5 text-xs text-sand">
            Enter exact spelling as printed on your ID — do not enter your Aadhaar number.
          </p>
          {err(errors.name)}
        </div>

        <div>
          <label className={labelClass} htmlFor="phone">Mobile / WhatsApp Number *</label>
          <div className="mt-2 flex items-stretch">
            <span className="inline-flex items-center rounded-l-sm border border-r-0 border-hairline bg-sand-faint px-3.5 text-sm text-forest tnum">
              +91
            </span>
            <input
              id="phone"
              type="tel"
              inputMode="numeric"
              maxLength={10}
              value={form.phone}
              onChange={(e) => update('phone', e.target.value.replace(/\D/g, ''))}
              placeholder="98765 43210"
              className={`${inputClass} rounded-l-none tnum`}
            />
          </div>
          {err(errors.phone)}
        </div>

        <div>
          <label className={labelClass} htmlFor="date">Preferred Safari Date *</label>
          <input
            id="date"
            type="date"
            min={new Date().toISOString().split('T')[0]}
            max={new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}
            value={form.date}
            onChange={(e) => update('date', e.target.value)}
            className={`mt-2 ${inputClass} tnum`}
          />
          {err(errors.date)}
        </div>

        <fieldset>
          <legend className={labelClass}>Vehicle Preference</legend>
          <div className="mt-2 grid grid-cols-2 gap-3">
            {['6-Seater 4x4 Gypsy', '20-Seater Canter'].map((v) => (
              <label
                key={v}
                className={`flex cursor-pointer items-center gap-2.5 rounded-sm border px-3.5 py-2.5 text-sm transition-colors duration-150 ${
                  form.vehicle === v ? 'border-forest bg-sand-faint text-forest' : 'border-hairline bg-white text-slate-body hover:border-sand'
                }`}
              >
                <input
                  type="radio"
                  name="vehicle"
                  value={v}
                  checked={form.vehicle === v}
                  onChange={() => update('vehicle', v)}
                  className="accent-forest"
                />
                {v}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className={labelClass}>Shift Preference</legend>
          <div className="mt-2 grid grid-cols-2 gap-3">
            {['Morning Shift', 'Afternoon Shift'].map((s) => (
              <label
                key={s}
                className={`flex cursor-pointer items-center gap-2.5 rounded-sm border px-3.5 py-2.5 text-sm transition-colors duration-150 ${
                  form.shift === s ? 'border-forest bg-sand-faint text-forest' : 'border-hairline bg-white text-slate-body hover:border-sand'
                }`}
              >
                <input
                  type="radio"
                  name="shift"
                  value={s}
                  checked={form.shift === s}
                  onChange={() => update('shift', s)}
                  className="accent-forest"
                />
                {s}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label className={labelClass} htmlFor="guests">Number of Guests (1–6)</label>
          <input
            id="guests"
            type="number"
            min={1}
            max={6}
            value={form.guests}
            onChange={(e) => {
              const raw = e.target.value;
              const n = Math.min(6, Math.max(1, Number(raw) || 1));
              update('guests', String(n));
            }}
            className={`mt-2 w-32 ${inputClass} tnum`}
          />
          <p className="mt-1.5 text-xs text-sand">For groups larger than 6, mention the count on WhatsApp.</p>
        </div>

        <label className="flex cursor-pointer items-start gap-3 rounded-sm bg-sand-faint px-4 py-3">
          <input
            type="checkbox"
            checked={form.consent}
            onChange={(e) => update('consent', e.target.checked)}
            className="mt-0.5 accent-forest"
          />
          <span className="text-xs leading-relaxed text-slate-body">
            I confirm these details are accurate for permit availability verification.
          </span>
        </label>
        {err(errors.consent)}

        <button
          onClick={handleContinue}
          className="w-full rounded-sm bg-forest px-6 py-3.5 text-sm font-medium text-cream transition-colors duration-200 hover:bg-forest-soft"
        >
          Continue to WhatsApp
        </button>

        <button
          type="button"
          onClick={handleCopy}
          className="w-full rounded-sm border border-hairline bg-white px-6 py-3 text-sm font-medium text-forest transition-colors duration-200 hover:border-forest"
        >
          {copied ? 'Inquiry Details Copied' : 'Copy Inquiry Details'}
        </button>
        <p className="text-center text-xs leading-relaxed text-sand">
          Continue opens a pre-filled WhatsApp message to our desk. The visitor must tap Send for you to receive the inquiry.
          No WhatsApp installed? Copy the details and paste them into any chat with our desk.
        </p>
      </form>
    </div>
  );
}
