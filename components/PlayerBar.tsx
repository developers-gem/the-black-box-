"use client";

import { useEffect, useRef } from "react";
import { usePlayer } from "@/app/context/PlayerContext";
import { Play, Pause, SkipForward, SkipBack } from "lucide-react";

export default function PlayerBar() {
  const { current, isPlaying, toggle, next, prev } = usePlayer();
  const audioRef = useRef<HTMLAudioElement>(null);

  // 🔥 IMPORTANT: reload + play on track change
  useEffect(() => {
    if (!audioRef.current || !current) return;

    audioRef.current.src = current.src;
    audioRef.current.load(); // 🔥 force reload

    if (isPlaying) {
      audioRef.current.play().catch(() => {});
    }
  }, [current]);

  // play/pause toggle
  useEffect(() => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.play().catch(() => {});
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  if (!current) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#181818] border-t border-white/10 px-6 py-3 z-50">

      <div className="flex items-center justify-between">

        {/* LEFT */}
        <div className="flex items-center gap-3">
          <img src={current.image} className="w-12 h-12 rounded" />
          <div>
            <p className="text-sm">{current.title}</p>
            <p className="text-xs text-gray-400">{current.artist}</p>
          </div>
        </div>

        {/* CENTER */}
        <div className="flex items-center gap-4">
          <button onClick={prev}>
            <SkipBack size={18} />
          </button>

          <button
            onClick={toggle}
            className="bg-white text-black p-2 rounded-full"
          >
            {isPlaying ? <Pause size={18} /> : <Play size={18} />}
          </button>

          <button onClick={next}>
            <SkipForward size={18} />
          </button>
        </div>

        {/* RIGHT */}
        <div className="w-32" />

      </div>

      {/* AUDIO */}
      <audio ref={audioRef} />
    </div>
  );
}