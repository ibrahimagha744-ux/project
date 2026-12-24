export const WHATSAPP_NUMBER = '918005625415';

export interface Vehicle {
  name: string;
  capacity: string;
  zones: string;
  character: string[];
  bestFor: string;
}

export const VEHICLES: Vehicle[] = [
  {
    name: '6-Seater Gypsy (4x4 Open Jeep)',
    capacity: 'Up to 6 guests per vehicle — full private hire or individual shared seats',
    zones: 'Access to all 10 zones, including rugged terrain in Zones 7 & 8',
    character: [
      'Smaller, nimbler vehicle that handles rocky inclines and narrow forest tracks',
      'Lower seating height brings you closer to eye level with the landscape',
      'Preferred by wildlife photographers for unobstructed sightlines',
    ],
    bestFor: 'Photographers, small private groups, and visitors seeking Zone 7 & 8 access',
  },
  {
    name: '20-Seater Canter (Open Safari Bus)',
    capacity: 'Up to 20 guests per vehicle — per-seat booking at a lower rate',
    zones: 'Operates in Zones 1–6, 9 and 10 — not permitted in Zones 7 & 8',
    character: [
      'Open safari bus with elevated, ramped seating rows',
      'Most economical per-seat option for individuals and couples',
      'Same naturalist-guided route structure as private jeeps',
    ],
    bestFor: 'Budget-conscious travellers, larger families, and solo seat bookings',
  },
];

export interface BookingWindow {
  title: string;
  detail: string;
}

export const BOOKING_WINDOWS: BookingWindow[] = [
  {
    title: 'Advance Online Permits',
    detail:
      'Open up to 90 days ahead of travel. The recommended route for weekend, holiday and peak-season (November to April) dates, when permits sell out weeks in advance.',
  },
  {
    title: 'Tatkal Quota',
    detail:
      'A limited emergency quota that opens one day prior to travel at 11:00 AM. Useful for last-minute plans, but seat availability is never guaranteed.',
  },
  {
    title: 'Current Booking / Cancellation Slots',
    detail:
      'Leftover and cancelled permits released on the day or morning of travel, strictly subject to Forest Department availability. High demand, low certainty.',
  },
];

export interface Zone {
  number: string;
  name: string;
  highlights: string;
}

export const CORE_ZONES: Zone[] = [
  { number: '1', name: 'Singh Dwar, Sultanpur & Tutti Deh', highlights: 'Hilly forest terrain on the reserve edge' },
  { number: '2', name: 'Jogi Mahal, Phuta Kot & Nal Ghati', highlights: 'Key waterholes; high activity year-round' },
  { number: '3', name: 'Padam Talao, Rajbagh Ruins & Malik Talao', highlights: 'Iconic lakes and historic ruins' },
  { number: '4', name: 'Tamkhan, Lakkad Dah & Berda', highlights: 'Rocky water bodies and dense cover' },
  { number: '5', name: 'Kachida, Jokha & Bakola', highlights: 'Open grasslands, banyan groves; leopards and sloth bears' },
];

export const BUFFER_ZONES: Zone[] = [
  { number: '6', name: 'Kundal / Palli Darwaza Gate', highlights: 'Open grasslands bordering Zone 1; strong birdlife' },
  { number: '7', name: 'Chidikho Gate', highlights: 'Quiet rocky terrain — Gypsy only' },
  { number: '8', name: 'Balas Gate', highlights: 'Steep cliffs and ravines — Gypsy only' },
  { number: '9', name: 'Kuwalji / Badh Gate', highlights: 'Chakal riverbanks; roughly 40–45 km from Sawai Madhopur town' },
  { number: '10', name: 'Aantri Gate', highlights: 'Mixed terrain with low vehicle density' },
];

export interface TimingsRow {
  period: string;
  morning: string;
  afternoon: string;
}

export const TIMINGS: TimingsRow[] = [
  { period: 'Oct 1 – Oct 31', morning: '6:30 AM – 10:00 AM', afternoon: '2:30 PM – 6:00 PM' },
  { period: 'Nov 1 – Jan 31', morning: '7:00 AM – 10:30 AM', afternoon: '2:00 PM – 5:30 PM' },
  { period: 'Feb 1 – Mar 31', morning: '6:30 AM – 10:00 AM', afternoon: '2:30 PM – 6:00 PM' },
  { period: 'Apr 1 – May 15', morning: '6:00 AM – 9:30 AM', afternoon: '3:00 PM – 6:30 PM' },
  { period: 'May 16 – Jun 30', morning: '6:00 AM – 9:30 AM', afternoon: '3:30 PM – 7:00 PM' },
];

export const MONSOON_NOTE =
  'Monsoon (Jul 1 – Sep 30): Zones 1–5 remain closed. Zones 6–10 operate subject to weather and Forest Department orders. Each safari lasts approximately 3 hours 30 minutes.';

export const CLOSURE_RULE =
  'Zones 1–5 are closed every Wednesday. Zones 6–10 are closed every Tuesday. Plan your travel dates accordingly.';
