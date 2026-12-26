"use server";

import { headers } from "next/headers";
import { employeeCounts, enquiryFields, needs, type EnquiryField, type EnquiryState, type EnquiryValues } from "@/lib/enquiry";

const LIMITS: Record<EnquiryField, number> = {
  name: 100, company: 120, email: 200, phone: 30, employees: 20, need: 30, message: 2000,
};
const FAILED = "Sorry, we could not send your message. Please email info@nexerapayroll.co.za or call +27 69 857 4895.";

/* Slows down robots. This memory is per running server, so it is a brake and not a guarantee. */
const HOUR = 3_600_000;
const recent = new Map<string, number[]>();
function tooMany(key: string, max: number) {
  const now = Date.now();
  for (const [k, times] of recent) if (times.every((t) => now - t > HOUR)) recent.delete(k);
  const times = (recent.get(key) ?? []).filter((t) => now - t < HOUR);
  if (times.length >= max) return true;
  recent.set(key, [...times, now]);
  return false;
}

export async function sendEnquiry(_previous: EnquiryState, form: FormData): Promise<EnquiryState> {
  const values = Object.fromEntries(enquiryFields.map((f) => {
    const raw = form.get(f);
    const text = typeof raw === "string" ? raw.trim() : "";
    return [f, f === "message" ? text : text.replace(/\s+/g, " ")];
  })) as EnquiryValues;

  // People never see this box, so only robots fill it in. Say thank you and send nothing.
  if (form.get("leave_empty")) return { status: "sent" };

  const errors: EnquiryState["errors"] = {};
  if (!values.name) errors.name = "Please enter your name.";
  if (!values.company) errors.company = "Please enter your company name.";
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]{2,}$/.test(values.email)) errors.email = "Please enter a valid email address.";
  if (values.phone && !/^[+\d][\d\s()-]{8,}$/.test(values.phone)) errors.phone = "Please enter a valid phone number, or leave it empty.";
  if (!employeeCounts.includes(values.employees)) errors.employees = "Please choose the number of employees.";
  if (!needs.includes(values.need)) errors.need = "Please choose what you need.";
  for (const f of enquiryFields) if (values[f].length > LIMITS[f]) {
    errors[f] = `Please use ${LIMITS[f]} characters or fewer.`;
    values[f] = values[f].slice(0, LIMITS[f]);
  }
  if (Object.keys(errors).length) return { status: "error", message: "Please check the marked boxes.", errors, values };

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (tooMany(ip, 5) || tooMany("everyone", 20)) {
    return { status: "error", message: "We received too many messages at once. Please email info@nexerapayroll.co.za or call +27 69 857 4895.", values };
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("Enquiry not sent: RESEND_API_KEY is not set");
    return { status: "error", message: FAILED, values };
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        from: "NexEra Website <noreply@nexerapayroll.co.za>",
        to: [process.env.ENQUIRY_TO || "info@nexerapayroll.co.za"],
        reply_to: values.email,
        subject: `New enquiry: ${values.company} (${values.need})`,
        text: [
          "Someone filled in the enquiry form on the NexEra website.", "",
          `Name: ${values.name}`, `Company: ${values.company}`, `Email: ${values.email}`, `Phone: ${values.phone || "not given"}`,
          `Employees: ${values.employees}`, `Needs: ${values.need}`, "",
          "Message:", values.message || "none", "",
          "Click Reply to answer them directly.",
        ].join("\n"),
      }),
    });
    if (!res.ok) throw new Error(`Resend answered ${res.status}`);
  } catch (e) {
    console.error("Enquiry not sent:", e instanceof Error ? e.message : "unknown error");
    return { status: "error", message: FAILED, values };
  }
  return { status: "sent" };
}
