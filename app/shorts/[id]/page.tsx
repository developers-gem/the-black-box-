"use client";

import LayoutWrapper from "@/components/LayoutWrapper";
import { useParams, useRouter } from "next/navigation";

const shorts = [
  "/videos/video-3.mp4",
  "/videos/video-2.mp4",
  "/videos/video-3.mp4",
  "/videos/video-2.mp4",
];

export default function ShortsPage() {
  const { id } = useParams();
  const router = useRouter();

  const index = Number(id);

  return (
    <div className="h-screen w-full bg-black flex items-center justify-center relative">
<LayoutWrapper>
      {/* CLOSE */}
      <button
        onClick={() => router.push("/")}
        className="absolute top-5 left-5 text-white text-xxl z-1000"
      >
        ✕
      </button>

      {/* VIDEO */}
      <div className="w-[360px] h-[640px] rounded-xl overflow-hidden relative">

        <video
          src={shorts[index]}
          autoPlay
          loop
          controls
          className="w-full h-full object-cover"
        />

      </div>

      {/* NAVIGATION */}
      <div className="absolute right-6 flex flex-col gap-4">

        <button
          onClick={() => router.push(`/shorts/${index - 1}`)}
          disabled={index === 0}
          className="bg-white/10 px-3 py-2 rounded"
        >
          ↑
        </button>

        <button
          onClick={() => router.push(`/shorts/${index + 1}`)}
          disabled={index === shorts.length - 1}
          className="bg-white/10 px-3 py-2 rounded"
        >
          ↓
        </button>

      </div>
</LayoutWrapper>
    </div>
  );
}