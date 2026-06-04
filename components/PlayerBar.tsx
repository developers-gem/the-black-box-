"use client";

import { useEffect, useRef } from "react";
import { usePlayer } from "@/app/context/PlayerContext";
import {
  Play,
  Pause,
  SkipForward,
  SkipBack,
  X,
} from "lucide-react";

export default function PlayerBar() {
  const {
    current,
    isPlaying,
    toggle,
    next,
    prev,
    closePlayer,
  } = usePlayer();

  const audioRef = useRef<HTMLAudioElement>(null);

  // Reload audio when track changes
  useEffect(() => {
    if (!audioRef.current || !current) return;

    audioRef.current.src = current.src;
    audioRef.current.load();

    if (isPlaying) {
      audioRef.current.play().catch(() => {});
    }
  }, [current]);

  // Play / Pause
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
        <div className="flex items-center gap-3 min-w-0">
          <img
            src={current.image}
            alt={current.title}
            className="w-12 h-12 rounded object-cover"
          />

          <div>
            <p className="text-sm font-medium">
              {current.title}
            </p>

            <p className="text-xs text-gray-400">
              {current.artist}
            </p>
          </div>
        </div>

        {/* CENTER */}
        <div className="flex items-center gap-4">
          <button
            onClick={prev}
            className="hover:text-gray-300 transition"
          >
            <SkipBack size={20} />
          </button>

          <button
            onClick={toggle}
            className="bg-white text-black p-2 rounded-full hover:scale-105 transition"
          >
            {isPlaying ? (
              <Pause size={18} />
            ) : (
              <Play size={18} />
            )}
          </button>

          <button
            onClick={next}
            className="hover:text-gray-300 transition"
          >
            <SkipForward size={20} />
          </button>
        </div>

        {/* RIGHT */}
        <div className="w-32 flex justify-end">
          <button
            onClick={closePlayer}
            className="p-2 rounded-full hover:bg-white/10 transition"
            title="Close Player"
          >
            <X size={20} />
          </button>
        </div>

      </div>

      {/* AUDIO */}
      <audio ref={audioRef} />
    </div>
  );
}