/* Unemployment benefits, from Schedule 2 of the Unemployment Insurance Act:
   60% of pay for the lowest earners, sliding to 38% at the ceiling. Days come from section 13(3). */
export const UIF_CEILING = 17712;
const day = (monthly: number) => (monthly * 12) / 365;

export const rate = (monthly: number, ceiling = UIF_CEILING) => 29.2 + (30.8 * 0.4 * ceiling) / (0.4 * ceiling + Math.min(monthly, ceiling));

export function benefit(monthly: number, monthsWorked: number, ceiling = UIF_CEILING) {
  const wage = Math.min(Math.max(monthly, 0), ceiling), pct = rate(wage, ceiling);
  const daily = (day(wage) * pct) / 100, late = day(wage) * 0.2;
  const days = Math.floor((Math.min(Math.max(monthsWorked, 0), 48) * 365) / 12 / 4);
  const first = Math.min(days, 238);
  return { pct, daily, month: daily * 30, lateMonth: late * 30, days, total: first * daily + (days - first) * late };
}
