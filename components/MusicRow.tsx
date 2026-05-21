"use client";

import { useEffect, useRef } from "react";
import MusicCard from "./MusicCard";

const music = [
  {
    title: "Chill Vibes",
    image: "/images/poster-1.jpg",
    artist: "Various Artists",
  },
  {
    title: "LoFi Beats",
    image: "/images/poster-2.jpg",
    artist: "LoFi Studio",
  },
  {
    title: "Workout Mix",
    image: "/images/poster-3.jpg",
    artist: "DJ Energy",
  },
  {
    title: "LoFi Beats",
    image: "/images/poster-4.jpg",
    artist: "LoFi Studio",
  },
  {
    title: "Top Hits",
    image: "/images/poster-5.jpg",
    artist: "Global Charts",
  },
  {
    title: "LoFi Beats",
    image: "/images/poster-1.jpg",
    artist: "LoFi Studio",
  },
  {
    title: "LoFi Beats",
    image: "/images/poster-3.jpg",
    artist: "LoFi Studio",
  },
  {
    title: "LoFi Beats",
    image: "/images/poster-4.jpg",
    artist: "LoFi Studio",
  },
  
];

export default function MusicRow() {
  const rowRef = useRef<HTMLDivElement>(null);

  /* AUTO SLIDE */
  useEffect(() => {
    const interval = setInterval(() => {
      if (rowRef.current) {
        const container = rowRef.current;

        // Reset when reaching end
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
            left: 320,
            behavior: "smooth",
          });
        }
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full mb-12 relative group">

      {/* TITLE */}
      <div className="flex items-center gap-4">
    
   <h2 className="text-2xl font-semibold mb-4 px-1">
        🎵 The Daily Music Mix
      </h2>

    <img
      src="/images/music-image-1.jpg"
      alt="lady"
      className="w-10 md:w-10 opacity-60 rounded-md mb-2"
    />

  </div>

      {/* LEFT BUTTON */}
      <button
        onClick={() => {
          rowRef.current?.scrollBy({
            left: -320,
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
            left: 320,
            behavior: "smooth",
          });
        }}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-30 bg-black/60 hover:bg-black/80 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition"
      >
        ▶
      </button>

      {/* MUSIC CAROUSEL */}
      <div
        ref={rowRef}
        className="flex gap-6 px-6 overflow-x-auto scrollbar-hide scroll-smooth"
      >
        {[...music, ...music].map((item, i) => (
          <MusicCard key={i} {...item} />
        ))}
      </div>

    </div>
  );
}