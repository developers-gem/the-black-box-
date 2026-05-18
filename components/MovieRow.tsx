"use client";

import { useEffect, useRef } from "react";
import MovieCard from "./MovieCard";

type Props = {
  title: string;
  movies: string[];
};

export default function MovieRow({ title, movies }: Props) {
  const rowRef = useRef<HTMLDivElement>(null);

  /* AUTO CAROUSEL */
  useEffect(() => {
    const interval = setInterval(() => {
      if (rowRef.current) {
        const container = rowRef.current;

        // Reset to start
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
    <div className="w-full mb-10 relative group">

      {/* ROW TITLE */}
      <h2 className="text-xl font-semibold mb-4 px-6">
        {title}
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

      {/* SCROLL ROW */}
      <div
        ref={rowRef}
        className="flex gap-4 px-6 overflow-x-auto scrollbar-hide scroll-smooth"
      >
        {[...movies, ...movies].map((img, i) => (
          <MovieCard
            key={i}
            image={img}
            title={`Movie ${i + 1}`}
          />
        ))}
      </div>

    </div>
  );
}