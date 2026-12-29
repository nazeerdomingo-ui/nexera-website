"use client";

import { useEffect, useState } from "react";

const APP = "https://app.nexerapayroll.co.za/login";
// manifestId must match the start address in the app's manifest, or the browser refuses to install it
const MANIFEST = { manifest: "https://app.nexerapayroll.co.za/manifest.json", manifestId: "https://app.nexerapayroll.co.za/" };

type InstallNavigator = Navigator & { install?: (options: typeof MANIFEST) => Promise<unknown> };

const open = <>Open <a href={APP}>app.nexerapayroll.co.za</a></>;
const devices: { id: string; name: string; ways: { browser: string; steps: React.ReactNode[] }[]; after: string }[] = [
  {
    id: "windows", name: "Windows",
    ways: [
      { browser: "Chrome", steps: [<>{open} in Chrome.</>, "Click the three dots at the top right.", <>Choose <strong>Cast, save and share</strong>, then <strong>Install page as app</strong>.</>, <>Click <strong>Install</strong>.</>] },
      { browser: "Microsoft Edge", steps: [<>{open} in Edge.</>, "Click the three dots at the top right.", <>Choose <strong>More tools</strong>, then <strong>Apps</strong>, then <strong>Install this site as an app</strong>.</>, <>Click <strong>Install</strong>.</>] },
    ],
    after: "NexEra opens in its own window. Find it again in your Start menu.",
  },
  {
    id: "mac", name: "Mac",
    ways: [
      { browser: "Safari", steps: [<>{open} in Safari.</>, <>In the menu bar, choose <strong>File</strong>, then <strong>Add to Dock</strong>.</>, <>Click <strong>Add</strong>.</>] },
      { browser: "Chrome", steps: [<>{open} in Chrome.</>, "Click the three dots at the top right.", <>Choose <strong>Cast, save and share</strong>, then <strong>Install page as app</strong>.</>, <>Click <strong>Install</strong>.</>] },
    ],
    after: "NexEra opens in its own window. Safari needs macOS Sonoma or newer.",
  },
  {
    id: "android", name: "Android",
    ways: [{ browser: "Chrome", steps: [<>{open} in Chrome.</>, "Tap the three dots at the top right.", <>Tap <strong>Add to home screen</strong>, then <strong>Install</strong>.</>] }],
    after: "The NexEra icon appears with your other apps.",
  },
  {
    id: "iphone", name: "iPhone and iPad",
    ways: [{ browser: "Safari", steps: [<>{open} in Safari.</>, <>Tap the <strong>Share</strong> button, the square with an arrow pointing up. If you don&apos;t see it, tap the three dots first.</>, <>Scroll down and tap <strong>Add to Home Screen</strong>.</>, <>Tap <strong>Add</strong>.</>] }],
    after: "The NexEra icon appears on your home screen.",
  },
];

function thisDevice() {
  const ua = navigator.userAgent;
  if (/android/i.test(ua)) return "android";
  if (/iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) return "iphone"; // iPads say they are Macs
  return /macintosh/i.test(ua) ? "mac" : "windows";
}

export default function InstallApp() {
  const [device, setDevice] = useState("windows");
  const [oneClick, setOneClick] = useState(false);
  const [state, setState] = useState<"" | "busy" | "done" | "failed">("");

  useEffect(() => {
    // Only known in the visitor's browser, so it is set after the page loads
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDevice(thisDevice());
    setOneClick(typeof (navigator as InstallNavigator).install === "function");
  }, []);

  const install = async () => {
    setState("busy");
    try {
      await (navigator as InstallNavigator).install!(MANIFEST);
      setState("done");
    } catch (e) {
      setState((e as Error).name === "AbortError" ? "" : "failed"); // AbortError: the visitor chose not to install
    }
  };

  return (
    <>
      {oneClick && (
        <div className="text-center mb-14 sm:mb-16">
          <button onClick={install} disabled={state === "busy"} className="btn btn-sun text-lg cursor-pointer !px-10">Install NexEra</button>
          <p role="status" className="mt-4 min-h-7">
            {state === "done" ? "NexEra is installed. Open it and sign in."
              : state === "failed" ? "Your browser could not install it from here. Follow the steps below instead."
              : "Your browser will ask you to confirm. You can also follow the steps below."}
          </p>
        </div>
      )}

      <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink mb-6">Steps for your device</h2>
      <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label="Choose your device">
        {devices.map((d) => (
          <button key={d.id} onClick={() => setDevice(d.id)} aria-pressed={d.id === device}
            className={`min-h-11 px-5 rounded-full text-[15px] font-medium cursor-pointer transition-colors ${d.id === device ? "bg-ocean text-white" : "bg-sky text-ink hover:text-ocean"}`}>
            {d.name}
          </button>
        ))}
      </div>
      {devices.map((d) => (
        <div key={d.id} hidden={d.id !== device}>
          <div className={`grid grid-cols-1 gap-5 ${d.ways.length > 1 ? "md:grid-cols-2" : ""}`}>
            {d.ways.map((w) => (
              <div key={w.browser} className="card article p-7">
                <h3>{w.browser}</h3>
                <ol className="!mb-0">{w.steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
              </div>
            ))}
          </div>
          <p className="mt-5">{d.after}</p>
        </div>
      ))}
    </>
  );
}
