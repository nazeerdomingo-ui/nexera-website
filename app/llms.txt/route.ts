import { guides } from "@/lib/guides";
import { outsourcingTiers, plans } from "@/lib/prices";
import { SITE } from "@/lib/seo";

export const dynamic = "force-static";

/* A plain summary for AI tools such as ChatGPT and Claude (llmstxt.org).
   Prices and articles come from the same lists the pages use, so they always match. */
export function GET() {
  const text = `# NexEra Payroll

> NexEra is cloud payroll and people management software for South African businesses. It can also run the whole payroll for you as an outsourced service. NexEra is based in Cape Town and works with businesses across South Africa.

NexEra calculates PAYE, UIF and SDL, makes payslips, tracks leave, prepares EMP201 figures and IRP5/IT3(a) certificates, and creates UI19 and bank payment files.

- Website: ${SITE}
- Client sign in: https://app.nexerapayroll.co.za
- Email: info@nexerapayroll.co.za
- Phone: +27 69 857 4895, Monday to Friday, 8am to 5pm

## Payroll software prices
Every plan is free for 30 days. Prices are in South African rand.

${plans.filter((p) => !p.trial).map((p) => `- ${p.name}: ${p.employees}. ${p.price === "Custom" ? "Custom price" : `${p.price} a month`}, plus an annual service fee of ${p.annualFee}.`).join("\n")}
- Employee Self Service Portal: optional on any plan, R999 a month.

## Payroll outsourcing prices
NexEra runs the payroll for you.

${outsourcingTiers.map((t) => `- ${t.employees}: ${t.price} ${t.note}. Once off setup fee: ${t.setupFee}.`).join("\n")}

## Main pages
- [Payroll software](${SITE}/payroll-software): what the software does each month and what it costs per employee
- [Payroll outsourcing](${SITE}/payroll-outsourcing): what is included, how it works and prices
- [Pricing](${SITE}/pricing): all plans, features and fees
- [Video tutorial](${SITE}/tutorial): a two and a half minute video of every main feature
- [Get the app](${SITE}/get-the-app): how to install NexEra on Windows, Mac, Android and iPhone
- [About NexEra](${SITE}/about): key facts about the company
- [Contact](${SITE}/contact): phone, email and enquiry form

## Free tools
- [Salary calculator](${SITE}/salary-calculator): PAYE, UIF and take home pay for South Africa
- [Payslip template](${SITE}/payslip-template): free Excel and Word payslip
- [Domestic worker payslip template](${SITE}/domestic-worker-payslip-template): free Excel payslip for domestic workers

## Payroll guides for South Africa
${guides.map((g) => `- [${g.title}](${SITE}${g.path}): ${g.description}`).join("\n")}
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
