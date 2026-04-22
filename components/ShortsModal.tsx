"use client";

import { useState } from "react";
import { X } from "lucide-react";

type Props = {
  shorts: string[];
  startIndex: number;
  onClose: () => void;
};

export default function ShortsModal({ shorts, startIndex, onClose }: Props) {
  const [index, setIndex] = useState(startIndex);

  return (
    <div className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center">

      {/* CLOSE BUTTON */}
      <button
        onClick={onClose}
        className="absolute top-25 right-5 text-white"
      >
        <X size={28} />
      </button>

      {/* VIDEO CONTAINER */}
      <div className="relative w-[320px] h-[600px] rounded-xl overflow-hidden">

        <img
          src={shorts[index]}
          className="w-full h-full object-cover"
        />

        {/* OVERLAY INFO */}
        <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/80 to-transparent">
          <p className="text-sm">Short {index + 1}</p>
        </div>
      </div>

      {/* NAVIGATION (simulate swipe for now) */}
      <div className="absolute right-6 flex flex-col gap-4">

        <button
          onClick={() => setIndex((prev) => (prev > 0 ? prev - 1 : prev))}
          className="bg-white/10 px-3 py-2 rounded"
        >
          ↑
        </button>

        <button
          onClick={() =>
            setIndex((prev) =>
              prev < shorts.length - 1 ? prev + 1 : prev
            )
          }
          className="bg-white/10 px-3 py-2 rounded"
        >
          ↓
        </button>

      </div>
    </div>
  );
}