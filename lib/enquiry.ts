/* Choices shown on the enquiry form. The server only accepts these values. */
export const employeeCounts = ["0 to 50", "51 to 100", "101 to 200", "More than 200"];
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
