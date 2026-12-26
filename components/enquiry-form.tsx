"use client";

import Link from "next/link";
import { startTransition, useActionState, useEffect, useRef } from "react";
import { sendEnquiry } from "@/app/contact/actions";
import { employeeCounts, needs, type EnquiryField, type EnquiryState } from "@/lib/enquiry";

const field = "w-full rounded-xl border bg-white px-4 text-ink text-base focus:outline-none focus:border-ocean focus:ring-2 focus:ring-ocean/30";
const start: EnquiryState = { status: "idle" };

export default function EnquiryForm() {
  const [state, action, pending] = useActionState(sendEnquiry, start);
  const result = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status !== "idle") result.current?.focus();
  }, [state]);

  if (state.status === "sent") {
    return (
      <div ref={result} tabIndex={-1} role="status" className="card p-7 sm:p-10 focus:outline-none">
        <h2 className="font-display font-bold text-ink text-3xl mb-3">Thank you</h2>
        <p className="text-lg">We have your message and will contact you soon. Our office hours are Monday to Friday, 8am to 5pm.</p>
      </div>
    );
  }

  const props = (name: EnquiryField, size = "h-12") => ({
    id: name, name, defaultValue: state.values?.[name] ?? "",
    className: `${field} ${size} ${state.errors?.[name] ? "border-[#b3261e]" : "border-[#8fb0c2]"}`,
    "aria-invalid": state.errors?.[name] ? true : undefined,
    "aria-describedby": state.errors?.[name] ? `${name}-error` : undefined,
  });
  const label = (name: EnquiryField, text: string, optional = false) => (
    <label htmlFor={name} className="block font-medium text-ink mb-1.5">{text}{optional && <span className="font-normal text-body"> (optional)</span>}</label>
  );
  const error = (name: EnquiryField) => state.errors?.[name] && <p id={`${name}-error`} className="text-[#b3261e] text-sm mt-1.5">{state.errors[name]}</p>;

  return (
    <form
      action={action}
      onSubmit={(e) => {
        // Keeps what was typed when something needs fixing
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => action(data));
      }}
      className="card p-6 sm:p-8"
    >
      <h2 className="font-display font-bold text-ink text-2xl sm:text-3xl mb-2">Send us a message</h2>
      <p className="mb-6">Tell us a little about your business and we will get back to you.</p>
      {state.message && <div ref={result} tabIndex={-1} role="alert" className="rounded-xl bg-[#fdecea] text-[#8c1d18] px-4 py-3 mb-6 focus:outline-none">{state.message}</div>}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>{label("name", "Your name")}<input {...props("name")} required maxLength={100} autoComplete="name" />{error("name")}</div>
        <div>{label("company", "Company name")}<input {...props("company")} required maxLength={120} autoComplete="organization" />{error("company")}</div>
        <div>{label("email", "Email address")}<input {...props("email")} type="email" required maxLength={200} autoComplete="email" />{error("email")}</div>
        <div>{label("phone", "Phone number", true)}<input {...props("phone")} type="tel" maxLength={30} autoComplete="tel" />{error("phone")}</div>
        <div>{label("employees", "Number of employees")}
          <select {...props("employees")} required><option value="" disabled>Please choose</option>{employeeCounts.map((o) => <option key={o}>{o}</option>)}</select>{error("employees")}</div>
        <div>{label("need", "What do you need?")}
          <select {...props("need")} required><option value="" disabled>Please choose</option>{needs.map((o) => <option key={o}>{o}</option>)}</select>{error("need")}</div>
        <div className="sm:col-span-2">{label("message", "Message", true)}<textarea {...props("message", "py-3 min-h-32")} rows={4} maxLength={2000} />{error("message")}</div>
      </div>
      <div className="absolute -left-[9999px]" aria-hidden="true"><label>Leave this empty<input name="leave_empty" tabIndex={-1} autoComplete="off" /></label></div>
      <p className="text-sm mt-5">We use your details only to answer your enquiry. Please do not send ID numbers, bank details or payslips here. Read our <Link href="/privacy" className="text-sea font-medium underline underline-offset-4 hover:text-ocean">privacy notice</Link>.</p>
      <button type="submit" disabled={pending} className="btn btn-sun mt-5 w-full sm:w-auto disabled:opacity-70">{pending ? "Sending" : "Send message"}</button>
    </form>
  );
}
