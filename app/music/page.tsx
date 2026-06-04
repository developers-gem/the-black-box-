"use client";

import LayoutWrapper from "@/components/LayoutWrapper";
import { Play } from "lucide-react";
import { usePlayer } from "@/app/context/PlayerContext";

const tracks = [
  {
    title: "Blinding Lights",
    artist: "The Weeknd",
    src: "/music/song-1.mp3",
    image: "/images/poster-4.jpg",
  },
  {
    title: "Levitating",
    artist: "Dua Lipa",
    src: "/music/song-2.mp3",
    image: "/images/poster-1.jpg",
  },
  {
    title: "Stay",
    artist: "The Kid LAROI",
    src: "/music/song-2.mp3",
    image: "/images/poster-2.jpg",
  },
  {
    title: "As It Was",
    artist: "Harry Styles",
    src: "/music/song-2.mp3",
    image: "/images/poster-5.jpg",
  },
];

export default function MusicPage() {
  const { play } = usePlayer();

  return (
    <LayoutWrapper>
      <div className="min-h-screen bg-[#0B0B0F] text-white px-6 pt-6 pb-24">

        {/* 🎧 HERO */}
        {/* 🎧 HERO BANNER */}
        <div className="bg-gradient-to-r from-[#151520] to-[#1f1f2b] rounded-2xl p-8 mb-10">

          <div className="flex flex-col md:flex-row items-center gap-6">

            {/* LEFT POSTER */}
            <img
              src="/images/poster-2.jpg"
              alt="playlist"
              className="w-40 h-40 md:w-52 md:h-52 rounded-lg object-cover shadow-lg"
            />

            {/* CONTENT */}
            <div className="flex-1">

              {/* NEW PAGE NAME */}
              <h2 className="text-4xl md:text-5xl font-bold text-purple-400 mb-2">
                SOUND CLOUD
              </h2>

              {/* EXISTING MONIKER */}
              <h1 className="text-3xl md:text-4xl font-bold">
                The Daily Music Mix
              </h1>

              <p className="text-gray-400 mt-3">
                A mix of trending global hits and curated vibes
              </p>
            </div>

            {/* RIGHT IMAGE */}
            <img
              src="/images/music-image-1.jpg"
              alt="artist"
              className="hidden md:block w-28 md:w-36 opacity-70 rounded-lg"
            />

          </div>
        </div>

        {/* 🎵 GRID */}
        <h2 className="text-xl font-semibold mb-6">
          Made for You
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">

          {tracks.map((track, i) => (
            <div
              key={i}
              onClick={() => play(tracks[0], tracks, i)} // ✅ play on click
              className="bg-[#141414] p-4 rounded-lg hover:bg-[#1a1a1a] transition cursor-pointer group"
            >

              {/* IMAGE */}
              <div className="relative">
                <img
                  src={track.image}
                  className="w-full h-40 object-cover rounded-md"
                />

                {/* PLAY BUTTON */}
                <button className="absolute bottom-2 right-2 bg-green-500 p-3 rounded-full opacity-0 group-hover:opacity-100 transition translate-y-2 group-hover:translate-y-0">
                  <Play size={18} fill="black" />
                </button>
              </div>

              {/* TEXT */}
              <h3 className="mt-3 text-sm font-semibold">
                {track.title}
              </h3>

              <p className="text-xs text-gray-400 mt-1">
                {track.artist}
              </p>

            </div>
          ))}

        </div>

      </div>
    </LayoutWrapper>
  );
}