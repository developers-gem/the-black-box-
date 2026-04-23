"use client";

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
  return (
    <div className="max-w-7xl mx-auto mb-12">

      <h2 className="text-xl font-semibold mb-4 px-6 flex items-center gap-2">
        <span className="text-red-500 text-2xl">▶</span>
        Shorts
      </h2>

      <div className="flex gap-3 px-6 overflow-x-auto scrollbar-hide">
        {shorts.map((img, i) => (
          <ShortCard
            key={i}
            index={i} // ✅ THIS FIXES "undefined"
            image={img}
            title={`Short ${i + 1}`}
            views="120K views"
          />
        ))}
      </div>

    </div>
  );
}