"use client";

import LayoutWrapper from "@/components/LayoutWrapper";
import VlogCard from "@/components/VlogCard";

const videos = [
  {
    id: 1,
    thumbnail: "/images/movie-1.jpg",
    title: "My Daily Vlog in Delhi 🔥",
    channel: "Pragati Vlogs",
    views: "120K views",
    time: "2 days ago",
    duration: "10:25",
  },
  {
    id: 2,
    thumbnail: "/images/movie-2.jpg",
    title: "Travel Vlog Goa Beach 🌊",
    channel: "Travel With Me",
    views: "89K views",
    time: "1 week ago",
    duration: "8:10",
  },
  {
    id: 3,
    thumbnail: "/images/movie-3.jpg",
    title: "Morning Routine Vlog ☀️",
    channel: "LifeStyle Hub",
    views: "45K views",
    time: "3 days ago",
    duration: "6:40",
  },
  {
    id: 4,
    thumbnail: "/images/movie-4.webp",
    title: "Office Day Vlog 💻",
    channel: "Work Life",
    views: "210K views",
    time: "5 days ago",
    duration: "12:00",
  },
];

export default function VlogsPage() {
  return (
    <div className="pt-6 px-4 md:px-6">
<LayoutWrapper>
      {/* HEADER */}
      <h1 className="text-xl font-semibold mb-6 text-white">
        Vlogs
      </h1>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {videos.map((video) => (
          <VlogCard
            key={video.id}
            id={video.id}
            image={video.thumbnail}   // ✅ FIXED
            creator={video.channel}   // ✅ FIXED
            title={video.title}
            views={video.views}
            time={video.time}
          />
        ))}

      </div>
</LayoutWrapper>
    </div>
  );
}