"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/icons";

/* Stays on screen for the whole page. Each click moves one screen further down;
   at the very bottom, where there is nothing left to scroll, it leads back up. */
export default function ScrollCue() {
  const [atTop, setAtTop] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const update = () => {
      setAtTop(window.scrollY < 60);
      setAtEnd(window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const go = () => {
    if (atEnd) window.scrollTo({ top: 0 });
    else if (atTop) document.getElementById("screens")?.scrollIntoView();
    else window.scrollBy({ top: window.innerHeight * 0.8 });
  };

  const label = atEnd ? "Back to top" : "Scroll down";
  return (
    <>
    {/* Room under the footer, so the button never covers its links */}
    <div className="h-20 sm:h-24 bg-white" aria-hidden="true" />
    <button onClick={go} aria-label={label}
      className={`fixed z-40 bottom-10 sm:bottom-14 left-1/2 -translate-x-1/2 flex items-center justify-center gap-2 min-h-12 min-w-12 rounded-full bg-white text-ink font-semibold text-[15px] whitespace-nowrap ring-1 ring-line shadow-[0_10px_30px_-8px_rgba(11,51,80,0.5)] hover:bg-sky transition-colors sm:pl-5 sm:pr-4 ${atTop || atEnd ? "pl-5 pr-4" : "max-sm:left-auto max-sm:right-4 max-sm:translate-x-0"}`}>
      {/* On phones the words drop away after the first scroll, and it tucks into the corner, so it covers less */}
      <span className={atTop || atEnd ? "" : "hidden sm:inline"}>{label}</span>
      <Icon name="down" className={`w-5 h-5 ${atEnd ? "rotate-180" : "animate-nudge"}`} />
    </button>
    </>
  );
}
