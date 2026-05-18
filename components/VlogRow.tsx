"use client";

import { useEffect, useRef } from "react";
import VlogCard from "./VlogCard";

const vlogs = [
  {
    title: "Day in My Life",
    image: "/images/movie-7.jpg",
    creator: "John Vlogs",
    views: "1.2M",
  },
  {
    title: "Goa Travel Vlog",
    image: "/images/movie-8.jpg",
    creator: "Travel Guru",
    views: "850K",
  },
  {
    title: "Startup Journey",
    image: "/images/movie-3.webp",
    creator: "Founder Talks",
    views: "420K",
  },
  {
    title: "Morning Routine",
    image: "/images/movie-4.webp",
    creator: "Lifestyle Hub",
    views: "600K",
  },
  {
    title: "Startup Journey",
    image: "/images/movie-3.webp",
    creator: "Founder Talks",
    views: "420K",
  },
  {
    title: "Day in My Life",
    image: "/images/movie-7.jpg",
    creator: "John Vlogs",
    views: "1.2M",
  },
];

export default function VlogRow() {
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
    <div className="max-w-7xl mx-auto mb-12 relative group">

      {/* TITLE */}
      <h2 className="text-2xl font-semibold mb-4 px-6">
        Daily Vlogs
      </h2>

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

      {/* VLOG CAROUSEL */}
      <div
        ref={rowRef}
        className="flex gap-6 px-6 overflow-x-auto scrollbar-hide scroll-smooth"
      >
        {[...vlogs, ...vlogs].map((vlog, i) => (
          <VlogCard
            key={i}
            id={i}
            image={vlog.image}
            title={vlog.title}
            creator={vlog.creator}
            views={vlog.views}
            time="2 days ago"
          />
        ))}
      </div>

    </div>
  );
}