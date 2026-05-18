"use client";

import { useEffect, useRef } from "react";
import ShortCard from "./ShortCard";

const shorts = [
  "/videos/video-3.mp4",
  "/videos/video-2.mp4",
  "/videos/video-1.mp4",
  "/videos/video-2.mp4",
  "/videos/video-1.mp4",
  "/videos/video-3.mp4",
  "/videos/video-2.mp4",
  "/videos/video-3.mp4",
];

export default function ShortsRow() {
  const rowRef = useRef<HTMLDivElement>(null);

  /* AUTO SLIDE */
  useEffect(() => {
    const interval = setInterval(() => {
      if (rowRef.current) {
        const container = rowRef.current;

        // Reset to start when reaching end
        if (
          container.scrollLeft + container.clientWidth >=
          container.scrollWidth - 10
        ) {
          container.scrollTo({
            left: 0,
            behavior: "smooth",
          });
        } else {
          container.scrollBy({
            left: 260,
            behavior: "smooth",
          });
        }
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-7xl mx-auto mb-12 relative group">

      {/* TITLE */}
      <h2 className="text-xl font-semibold mb-4 px-6 flex items-center gap-2">
        <span className="text-red-500 text-2xl">▶</span>
        Shorts
      </h2>

      {/* LEFT BUTTON */}
      <button
        onClick={() => {
          rowRef.current?.scrollBy({
            left: -260,
            behavior: "smooth",
          });
        }}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-30 bg-black/60 hover:bg-black/80 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition"
      >
        ◀
      </button>

      {/* RIGHT BUTTON */}
      <button
        onClick={() => {
          rowRef.current?.scrollBy({
            left: 260,
            behavior: "smooth",
          });
        }}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-30 bg-black/60 hover:bg-black/80 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition"
      >
        ▶
      </button>

      {/* SHORTS CAROUSEL */}
      <div
        ref={rowRef}
        className="flex gap-3 px-6 overflow-x-auto scrollbar-hide scroll-smooth"
      >
        {[...shorts, ...shorts].map((img, i) => (
          <ShortCard
            key={i}
            index={i}
            image={img}
            title={`Short ${i + 1}`}
            views="120K views"
          />
        ))}
      </div>

    </div>
  );
}