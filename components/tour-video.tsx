"use client";

import { useRef, useState } from "react";
import { TOUR } from "@/lib/tutorial";

/* Fills the space it is given and always shows the whole picture.
   The video only downloads once the visitor presses play. Phones get the tall version. */
export default function TourVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const play = () => {
    setStarted(true);
    video.current?.play().catch(() => {}); // the browser's own controls are there if it refuses
  };

  return (
    <>
      <video ref={video} controls={started} playsInline preload="none" aria-label="NexEra full feature video"
        className="absolute inset-0 w-full h-full object-contain">
        <source media="(max-width: 639px)" src={TOUR.tall} type="video/mp4" />
        <source src={TOUR.wide} type="video/mp4" />
      </video>
      {!started && (
        <button onClick={play} aria-label="Play the NexEra full feature video" className="group absolute inset-0 w-full h-full cursor-pointer">
          <picture>
            <source media="(max-width: 639px)" srcSet={TOUR.posterTall} />
            <img src={TOUR.posterWide} alt="" className="w-full h-full object-contain" />
          </picture>
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 flex items-center justify-center rounded-full bg-sun group-hover:bg-sun-2 transition-colors text-ink shadow-[0_12px_32px_-6px_rgba(11,51,80,0.6)]">
            <svg viewBox="0 0 24 24" className="w-11 h-11 ml-1" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" /></svg>
          </span>
        </button>
      )}
    </>
  );
}
