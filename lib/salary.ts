/* PAYE, UIF and SDL for the 2026/27 tax year (1 March 2026 to 28 February 2027).
   Used by the salary calculator and by the examples in the guides. Update every March. */
const brackets: [above: number, base: number, rate: number][] = [
  [0, 0, 0.18],
  [245100, 44118, 0.26],
  [383100, 79998, 0.31],
  [530200, 125599, 0.36],
  [695800, 185215, 0.39],
  [887000, 259783, 0.41],
  [1878600, 666339, 0.45],
];
export type Age = "under65" | "65to74" | "75plus";
const rebate: Record<Age, number> = { under65: 17820, "65to74": 27585, "75plus": 30834 };

const cents = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

function yearTax(income: number, age: Age, medicalPeople: number) {
  const [above, base, rate] = brackets.findLast(([a]) => income > a) ?? brackets[0];
  const credit = medicalPeople === 0 ? 0 : 376 + (medicalPeople > 1 ? 376 : 0) + Math.max(0, medicalPeople - 2) * 254;
  return Math.max(0, base + (income - above) * rate - rebate[age] - credit * 12);
}

/* One month's pay. A bonus is added once to the yearly income, not multiplied by 12. */
export function pay(salary: number, { bonus = 0, age = "under65" as Age, medicalPeople = 0, sdl = false } = {}) {
  const regular = yearTax(salary * 12, age, medicalPeople);
  const paye = cents(regular / 12 + yearTax(salary * 12 + bonus, age, medicalPeople) - regular);
  const gross = salary + bonus;
  const uif = cents(Math.min(gross, 17712) * 0.01);
  const sdlAmount = sdl ? cents(gross * 0.01) : 0;
  return { gross, paye, uif, net: cents(gross - paye - uif), sdl: sdlAmount, cost: cents(gross + uif + sdlAmount) };
}

/* R25 000 or R3 381.00, with spaces that never split across two lines */
export function money(n: number, decimals = 2) {
  const [whole, dec] = n.toFixed(decimals).split(".");
  return "R" + whole.replace(/\B(?=(\d{3})+$)/g, "\u00a0") + (dec ? "." + dec : "");
}
