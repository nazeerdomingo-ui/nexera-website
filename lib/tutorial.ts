/* The full feature video on /tutorial. Times are seconds into the video, and both shapes share them. */
export const TOUR = {
  wide: "/videos/nexera-full-tour-wide.mp4",
  tall: "/videos/nexera-full-tour-tall.mp4",
  posterWide: "/videos/nexera-full-tour-wide.jpg",
  posterTall: "/videos/nexera-full-tour-tall.jpg",
  duration: "PT2M16S",
  uploaded: "2026-12-29T12:00:00+02:00",
};

export const chapters: { at: number; title: string; text: string }[] = [
  { at: 7, title: "Your dashboard", text: "See your team, your pay and your tax on one screen." },
  { at: 12, title: "Add your employees", text: "Type them in one by one, or fill in the spreadsheet template and upload the whole team. NexEra checks every row first." },
  { at: 28, title: "Employee profiles", text: "Keep payslips, leave, cost centres and documents together for each person." },
  { at: 34.5, title: "Contract and probation alerts", text: "See every end date and the days left. NexEra emails HR and the line manager 30, 14, 7, 3 and 1 day before." },
  { at: 48, title: "Run your payroll", text: "Add back pay, overtime and bonuses, then click Run Payroll. PAYE, UIF and SDL are worked out for you. Check it and lock it." },
  { at: 64, title: "Payslips and exports", text: "Download or email every payslip. Export bank files, the GL journal, the UIF file and management reports." },
  { at: 74, title: "Corrections and final pay", text: "Reopen a payroll to correct it, recover an overpayment, or work out the final pay for someone who is leaving." },
  { at: 82, title: "Leave", text: "Approve requests with one click, or record leave from a paper form. The balances update themselves." },
  { at: 89.5, title: "SARS returns", text: "Get your EMP201, EMP501, IRP5 certificates and e@syFile import, ready to download." },
  { at: 99.5, title: "Move from another system", text: "Upload payslip history, year to date figures, leave balances and departments. Download your lists to Excel any time." },
  { at: 109.5, title: "Settings and companies", text: "Add your logo, pay items and cost centres. Choose what each user can see, switch companies, and see who did what and when." },
  { at: 120.5, title: "Staff portal", text: "Your team gets payslips and leave on their phones. The portal is an optional extra on any plan." },
];

export const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
