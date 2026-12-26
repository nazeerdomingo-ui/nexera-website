"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";

const KEY = "nexera-count";

// Leaves out our own visits and automated tests. On each of our own devices, open
// www.nexerapayroll.co.za/?count=off once (?count=on starts counting it again).
function skipOwnVisits(event: BeforeSendEvent) {
  if (navigator.webdriver) return null;
  const url = new URL(event.url);
  const choice = url.searchParams.get("count");
  try {
    if (choice === "off") localStorage.setItem(KEY, "off");
    if (choice === "on") localStorage.removeItem(KEY);
    if (localStorage.getItem(KEY) === "off") return null;
  } catch {
    if (choice === "off") return null; // storage blocked by the browser
  }
  return event;
}

export default function VisitorCounter() {
  return <Analytics beforeSend={skipOwnVisits} />;
}
