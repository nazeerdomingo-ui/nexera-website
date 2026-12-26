/* The one place website prices live. Every page and the data Google reads use these.
   The payroll system keeps its own copy of the subscription prices. */
export type Plan = { name: string; price: string; employees: string; annualFee: string; trial?: boolean; popular?: boolean; features: string[] };

export const plans: Plan[] = [
  {
    name: "Free Trial",
    price: "R0",
    employees: "Up to 10 employees",
    annualFee: "No annual service fee",
    trial: true,
    features: ["Full access for 30 days", "Payroll processing", "Payslip generation", "Leave management", "UIF & PAYE calculations", "Email support"],
  },
  {
    name: "Starter",
    price: "R999",
    employees: "Up to 10 employees",
    annualFee: "R5 000",
    features: ["Payroll processing", "Payslip generation", "Leave management", "UIF & PAYE calculations", "Email support"],
  },
  {
    name: "Professional",
    price: "R1 599",
    employees: "Up to 50 employees",
    annualFee: "R10 000",
    popular: true,
    features: ["Everything in Starter", "Multi-user access", "Role-based permissions", "Audit trail", "Reports & analytics", "Priority support"],
  },
  {
    name: "Business",
    price: "R2 599",
    employees: "Up to 200 employees",
    annualFee: "R15 000",
    features: ["Everything in Professional", "Advanced reporting", "Custom integrations", "Dedicated account manager", "Phone support", "SLA guarantee"],
  },
  {
    name: "Enterprise",
    price: "Custom",
    employees: "200+ employees",
    annualFee: "R20 000+",
    features: ["Everything in Business", "Custom development", "On-site training", "White-label options", "API access", "24/7 support"],
  },
];

export const outsourcingTiers = [
  { employees: "1 to 10 employees", price: "R5 999", note: "per month", setupFee: "R4 999" },
  { employees: "11 to 25 employees", price: "R8 999", note: "per month", setupFee: "R7 999" },
  { employees: "26 to 50 employees", price: "R12 999", note: "per month", setupFee: "R11 999" },
  { employees: "51 to 100 employees", price: "R15 999", note: "per month", setupFee: "R15 999" },
  { employees: "101 to 1 000+ employees", price: "Custom", note: "contact us for a quote", setupFee: "Custom" },
];

export const softwareFrom = plans[1].price;
export const outsourcingFrom = outsourcingTiers[0].price;
export const rand = (price: string) => price.replace(/\D/g, "");
