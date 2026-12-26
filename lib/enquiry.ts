/* Choices shown on the enquiry form. The server only accepts these values. */
export const employeeCounts = ["1 to 10", "11 to 50", "51 to 100", "101 to 250", "More than 250"];
export const needs = ["Payroll software", "Payroll outsourcing", "Not sure yet"];

export const enquiryFields = ["name", "company", "email", "phone", "employees", "need", "message"] as const;
export type EnquiryField = (typeof enquiryFields)[number];
export type EnquiryValues = Record<EnquiryField, string>;
export type EnquiryState = {
  status: "idle" | "sent" | "error";
  message?: string;
  errors?: Partial<EnquiryValues>;
  values?: EnquiryValues;
};
