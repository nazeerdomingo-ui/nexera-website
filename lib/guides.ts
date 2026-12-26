/* The guides, newest first. Used by the guides page, each article and the sitemap. */
export type Guide = { path: string; title: string; metaTitle: string; description: string; published: string };

export const guides: Guide[] = [
  {
    path: "/guides/emp201-emp501-dates-2027",
    title: "EMP201 and EMP501 due dates for 2027",
    metaTitle: "EMP201 Due Dates 2027 and EMP501 Deadlines | NexEra",
    description: "Every EMP201 due date for 2027, with weekends and public holidays worked out, what is known about the EMP501 deadlines, and what a late return can cost.",
    published: "2026-12-26",
  },
  {
    path: "/guides/register-for-paye-and-uif",
    title: "How to register for PAYE and UIF as an employer",
    metaTitle: "How to Register for PAYE and UIF as an Employer | NexEra",
    description: "Hiring your first employee? When you must register for PAYE, UIF and SDL, how to do it on SARS eFiling step by step, and what to do every month afterwards.",
    published: "2026-12-26",
  },
  {
    path: "/guides/how-to-calculate-paye",
    title: "How to calculate PAYE and UIF on a salary",
    metaTitle: "How to Calculate PAYE and UIF on a Salary | NexEra",
    description: "Work out PAYE and UIF by hand with the 2026/27 SARS tax tables. Worked examples for R15 000, R25 000 and R40 000 a month, a bonus and medical aid.",
    published: "2026-12-26",
  },
];

export const guide = (path: string) => guides.find((g) => g.path === path)!;
