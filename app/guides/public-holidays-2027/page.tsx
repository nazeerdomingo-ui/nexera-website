import Link from "next/link";
import GuidePage, { GuideTable } from "@/components/guide-page";
import { guide } from "@/lib/guides";
import { holidays2027 } from "@/lib/holidays";
import { money } from "@/lib/salary";
import { pageMeta } from "@/lib/seo";

const g = guide("/guides/public-holidays-2027");
export const metadata = pageMeta(g.path, g.metaTitle, g.description);

const day = 400;

export default function Page() {
  return (
    <GuidePage guide={g} intro="All the dates, the long weekends, how to get more days off with less leave, and what you must be paid." sources={[
      ["South African Government: Public holidays", "https://www.gov.za/about-sa/public-holidays"],
      ["Basic Conditions of Employment Act, section 18: Public holidays", "https://www.acts.co.za/basic/bcoe97_18__public_holidays"],
    ]}>
      <p>South Africa has <strong>12 public holidays in 2027, plus two extra Mondays</strong>: 22 March and 27 December. Ten of these days fall from Monday to Friday. Good Friday is 26 March and Family Day is 29 March.</p>

      <h2>List of public holidays in 2027</h2>
      <GuideTable head={["Date", "Holiday"]} rows={holidays2027} />
      <p>When a public holiday falls on a Sunday, the Monday after it is a public holiday too. When it falls on a Saturday, as on 1 May, no extra day is given. Government can also add a day, for example for an election.</p>

      <h2>Long weekends in 2027</h2>
      <GuideTable head={["Days off in a row", "Dates"]} rows={[
        ["3 days", "Friday 1 to Sunday 3 January"],
        ["3 days", "Saturday 20 to Monday 22 March"],
        ["4 days", "Friday 26 to Monday 29 March (Easter)"],
        ["3 days", "Saturday 7 to Monday 9 August"],
        ["3 days", "Friday 24 to Sunday 26 September"],
        ["3 days", "Saturday 25 to Monday 27 December"],
      ]} />

      <h2>How to get more days off with less leave</h2>
      <p>For someone who works Monday to Friday:</p>
      <ul>
        <li><strong>March:</strong> take 3 days, from Tuesday 23 to Thursday 25 March. You are off for 10 days, from Saturday 20 to Monday 29 March.</li>
        <li><strong>April:</strong> take Monday 26 April. You are off for 4 days, from Saturday 24 to Tuesday 27 April.</li>
        <li><strong>December:</strong> take Friday 17 December. You are off for 4 days, from Thursday 16 to Sunday 19 December.</li>
      </ul>
      <p>The employer must still approve the leave. See our guide on <Link href="/guides/annual-leave-and-leave-pay">annual leave</Link>.</p>

      <h2>Do you get paid for a public holiday?</h2>
      <p>Yes, if it falls on a day you normally work. You get your normal wage for the day without working.</p>

      <h2>What is the pay if you work on a public holiday?</h2>
      <p>You only have to work if you agreed to it. For someone who earns {money(day, 0)} a day:</p>
      <GuideTable head={["Situation", "Pay for the day"]} rows={[
        ["Normal working day, you stay home", money(day, 0)],
        ["Normal working day, you work the full day", <strong key="a">{money(day * 2, 0)}, which is double</strong>],
        ["Not your normal working day, you work the full day", <strong key="b">{money(day * 2, 0)}, one day’s wage plus the pay for the work</strong>],
        ["Not your normal working day, you stay home", "No extra pay"],
      ]} />
      <p>If a shift runs over two days, the whole shift counts for the day on which most of it was worked. More examples are in our guide on <Link href="/guides/overtime-sunday-public-holiday-pay">overtime, Sunday and public holiday pay</Link>.</p>

      <h2>Does a public holiday count as leave?</h2>
      <p>No. If a public holiday falls inside your annual leave on a day you would normally work, you get an extra day of paid leave.</p>

      <h2>Can you swap a public holiday?</h2>
      <p>Yes. The employer and employee can agree to exchange a public holiday for another day. Put it in writing.</p>

      <h2>For employers</h2>
      <p>Check your payday and bank cut off times in March and December, when holidays are close together. <Link href="/payroll-software">NexEra payroll software</Link> knows the South African public holidays and leaves them out when it counts leave days. Tax dates are in our list of <Link href="/guides/emp201-emp501-dates-2027">EMP201 and EMP501 dates for 2027</Link>.</p>
    </GuidePage>
  );
}
