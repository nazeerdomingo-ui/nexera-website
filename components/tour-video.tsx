"use client";

import { useRef, useState } from "react";
import { TOUR, chapters, clock } from "@/lib/tutorial";

/* The video only downloads once the visitor presses play. Phones get the tall version. */
export default function TourVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(-1);

  const play = (at?: number) => {
    const v = video.current;
    if (!v) return;
    setStarted(true);
    if (at !== undefined) {
      if (v.readyState > 0) v.currentTime = at;
      else v.addEventListener("loadedmetadata", () => { v.currentTime = at; }, { once: true });
      v.scrollIntoView({ block: "nearest" });
    }
    v.play().catch(() => {}); // the browser's own controls are there if it refuses
  };

  return (
    <>
      <div className="relative mx-auto max-w-[26rem] sm:max-w-none aspect-[9/16] sm:aspect-video rounded-2xl overflow-hidden bg-ocean shadow-[0_34px_70px_-26px_rgba(11,51,80,0.6)]">
        <video ref={video} controls={started} playsInline preload="none" aria-label="NexEra full feature video"
          className="absolute inset-0 w-full h-full object-contain scroll-mt-24 scroll-mb-6"
          onPlay={() => setStarted(true)}
          onTimeUpdate={(e) => { const t = e.currentTarget.currentTime + 0.3; setCurrent(chapters.findLastIndex((c) => c.at <= t)); }}>
          <source media="(max-width: 639px)" src={TOUR.tall} type="video/mp4" />
          <source src={TOUR.wide} type="video/mp4" />
        </video>
        {!started && (
          <button onClick={() => play()} aria-label="Play the NexEra full feature video" className="group absolute inset-0 w-full h-full cursor-pointer">
            <picture>
              <source media="(max-width: 639px)" srcSet={TOUR.posterTall} />
              <img src={TOUR.posterWide} alt="" className="w-full h-full object-cover" />
            </picture>
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-3 whitespace-nowrap rounded-full bg-sun group-hover:bg-sun-2 transition-colors text-ink font-semibold text-lg px-7 py-4 shadow-[0_12px_32px_-6px_rgba(11,51,80,0.6)]">
              <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" /></svg>
              Play video
            </span>
          </button>
        )}
      </div>

      <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink mt-16 sm:mt-20 mb-3">Jump to a feature</h2>
      <p className="text-lg leading-relaxed mb-8">Choose a part and the video plays from there.</p>
      <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {chapters.map((c, i) => (
          <li key={c.at}>
            <button onClick={() => play(c.at)} aria-current={i === current ? "true" : undefined}
              className={`card w-full h-full p-6 text-left flex flex-col cursor-pointer transition-colors hover:border-ocean ${i === current ? "!border-ocean !bg-sky" : ""}`}>
              <span className="text-sm font-semibold text-ocean tabular-nums mb-1.5">{clock(c.at)}</span>
              <span className="font-display text-xl font-bold text-ink mb-2 leading-tight">{c.title}</span>
              <span className="leading-relaxed">{c.text}</span>
            </button>
          </li>
        ))}
      </ol>
    </>
  );
}
