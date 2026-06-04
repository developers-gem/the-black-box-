"use client";

import LayoutWrapper from "@/components/LayoutWrapper";
import {
  History,
  ListVideo,
  Heart,
  Clock3,
  PlayCircle,
} from "lucide-react";

const historyVideos = [
  {
    title: "Blinding Lights",
    image: "/images/poster-1.jpg",
  },
  {
    title: "Levitating",
    image: "/images/poster-2.jpg",
  },
  {
    title: "Starboy",
    image: "/images/poster-3.jpg",
  },
  {
    title: "Faded",
    image: "/images/poster-4.jpg",
  },
];

const playlists = [
  {
    title: "Late Night Vibes",
    videos: 8,
    image: "/images/poster-5.jpg",
  },
  {
    title: "Workout Playlist",
    videos: 15,
    image: "/images/movie-5.jpg",
  },
];

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-[#0B0B0F] text-white">
      <LayoutWrapper>
        <div className="max-w-7xl mx-auto px-4 md:px-6  space-y-10">

          {/* PROFILE HEADER */}
          {/* LINK-UP BANNER */}
<div className="bg-gradient-to-r from-[#151520] to-[#1f1f2b] rounded-2xl p-8 mb-8">
  <div className="flex items-center justify-between">

    {/* LEFT SIDE - MONIKER */}
    <div>
      <p className="text-sm uppercase tracking-[4px] text-gray-400">
        YOU
      </p>

      <h1 className="text-4xl md:text-5xl font-bold mt-2">
        John Doe
      </h1>
    </div>

    {/* RIGHT SIDE - LINK-UP */}
    <div>
      <h2 className="text-4xl md:text-5xl font-bold text-cyan-400">
        LINK-UP
      </h2>
    </div>

  </div>
</div>
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <img
              src="/images/movie-5.jpg"
              alt="profile"
              className="w-24 h-24 rounded-full object-cover"
            />

            <div className="flex-1">
              <p className="text-gray-400 mt-1">john@email.com</p>

              <div className="flex gap-3 mt-4 flex-wrap">
                <div className="bg-[#16161d] px-4 py-2 rounded-xl text-sm">
                  8 Playlists
                </div>
              </div>
            </div>
          </div>

          {/* QUICK ACTIONS */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-[#141414] rounded-2xl p-5 hover:bg-[#1b1b22] transition cursor-pointer">
              <History size={24} />
              <p className="mt-3 font-medium">History</p>
            </div>

            <div className="bg-[#141414] rounded-2xl p-5 hover:bg-[#1b1b22] transition cursor-pointer">
              <ListVideo size={24} />
              <p className="mt-3 font-medium">Playlists</p>
            </div>

            <div className="bg-[#141414] rounded-2xl p-5 hover:bg-[#1b1b22] transition cursor-pointer">
              <Heart size={24} />
              <p className="mt-3 font-medium">Liked Videos</p>
            </div>

            <div className="bg-[#141414] rounded-2xl p-5 hover:bg-[#1b1b22] transition cursor-pointer">
              <Clock3 size={24} />
              <p className="mt-3 font-medium">Watch Later</p>
            </div>
          </div>

          {/* WATCH HISTORY */}
          <div>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-2xl font-semibold">Watch History</h2>

              <button className="text-sm text-gray-400 hover:text-white transition">
                View All
              </button>
            </div>

            <div className="space-y-4">
              {historyVideos.map((video, i) => (
                <div
                  key={i}
                  className="bg-[#141414] hover:bg-[#1a1a22] transition rounded-2xl p-4 flex items-center gap-4"
                >
                  <div className="w-32 h-20 rounded-xl overflow-hidden">
                    <img
                      src={video.image}
                      alt={video.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div>
                    <h3 className="font-medium">{video.title}</h3>

                    <p className="text-sm text-gray-400 mt-1">
                      Watched 2 hours ago
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* PLAYLISTS */}
          <div>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-2xl font-semibold">Your Playlists</h2>

              <button className="text-sm text-gray-400 hover:text-white transition">
                Create Playlist
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {playlists.map((playlist, i) => (
                <div
                  key={i}
                  className="bg-[#141414] rounded-2xl overflow-hidden hover:scale-[1.02] transition"
                >
                  <div className="h-36 overflow-hidden">
                    <img
                      src={playlist.image}
                      alt={playlist.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-4">
                    <h3 className="font-semibold text-lg">
                      {playlist.title}
                    </h3>

                    <p className="text-sm text-gray-400 mt-1">
                      {playlist.videos} videos
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </LayoutWrapper>
    </div>
  );
}