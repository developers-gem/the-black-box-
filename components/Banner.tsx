"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const slides = [
  {
    title: "Watch Movies & Live Shows",
    description:
      "Experience blockbuster movies, live TV, and premium video streaming.",
    image: "/images/banner.avif",
    tag: "🎬 Movies",
  },
  {
    title: "Discover Creator Content",
    description:
      "Explore vlogs, podcasts, and personal content from creators worldwide.",
    image: "/images/vlog-1.jpg",
    tag: "🎥 Creators",
  },
  {
    title: "Stream Music Anytime",
    description:
      "Enjoy global hits, curated playlists, and live music streaming.",
    image: "/images/music-image-2.jpg",
    tag: "🎵 Music",
  },
];

export default function Banner() {
  const [current, setCurrent] = useState(0);

  // 🔄 Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);
  
    


  const slide = slides[current];

  return (
    <div className="relative h-[75vh] w-full max-w-7xl mx-auto rounded-xl overflow-hidden">

      {/* IMAGE */}
      <img
        src={slide.image}
        className="w-full h-full object-cover transition duration-700"
      />

      {/* OVERLAYS */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/20 to-transparent" />
      <div className="absolute top-0 w-full h-32 bg-gradient-to-b from-black to-transparent" />
      <div className="absolute bottom-0 w-full h-40 bg-gradient-to-t from-[#0B0B0F] to-transparent" />

      {/* CONTENT */}
      <div className="absolute bottom-24 left-10 max-w-xl">

        {/* CATEGORY TAG */}
        <span className="text-sm text-red-500 font-semibold mb-2 block">
          {slide.tag}
        </span>

        <h1 className="text-5xl font-extrabold mb-4 leading-tight">
          {slide.title}
        </h1>

        <p className="text-gray-300 mb-6 text-lg">
          {slide.description}
        </p>

        {/* BUTTONS */}
       {/* BUTTONS */}
<div className="flex gap-4">

  <Link href="/music">
    <button className="bg-white text-black px-6 py-2 rounded-md font-semibold hover:bg-gray-200 transition">
      ▶ Explore
    </button>
  </Link>

  <Link href="/about">
    <button className="bg-gray-700/80 px-6 py-2 rounded-md hover:bg-gray-600 transition">
      Learn More
    </button>
  </Link>

</div>
      </div>

      {/* DOTS */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full ${
              i === current ? "bg-white" : "bg-gray-500"
            }`}
          />
        ))}
      </div>

    </div>
  );
}