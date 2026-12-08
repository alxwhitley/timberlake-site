// Prices from Erin's email of Dec 7, 2026 and the overnight rental agreement.
export const RATES = {
  overnight: 75,
  overnightMinimum: 25,
  room: 60,
  maxRooms: 24,
  school: 15,
  course: [0, 10, 20, 30, 35],
  teamBuilding: 10,
};

export interface QuoteInput {
  visit: 'retreats' | 'day-events' | 'field-trips';
  people: number;
  nights: number | null;
  rooms: number;
  elements: number;
  teamBuilding: boolean;
}

export type Estimate = { kind: 'total'; total: number } | { kind: 'office' } | { kind: 'invalid' };

export function nightsBetween(arrive: string, depart: string): number | null {
  // Date-only strings parse as UTC, so daylight saving never shifts the count.
  const nights = (Date.parse(depart) - Date.parse(arrive)) / 86_400_000;
  return Number.isInteger(nights) && nights > 0 ? nights : null;
}

export function estimate(q: QuoteInput): Estimate {
  const whole = (n: number, min: number) => Number.isSafeInteger(n) && n >= min;
  const overnight = q.visit === 'retreats';
  if (!whole(q.people, 1) || RATES.course[q.elements] === undefined) return { kind: 'invalid' };
  if (overnight && (q.nights === null || !whole(q.rooms, 0) || q.rooms > RATES.maxRooms)) return { kind: 'invalid' };
  if (q.visit === 'day-events') return { kind: 'office' };

  const stay = overnight
    ? (Math.max(q.people, RATES.overnightMinimum) * RATES.overnight + q.rooms * RATES.room) * q.nights!
    : q.people * RATES.school;
  const addOns = q.people * (RATES.course[q.elements] + (q.teamBuilding ? RATES.teamBuilding : 0));
  return { kind: 'total', total: stay + addOns };
}
