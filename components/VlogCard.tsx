"use client";

import Link from "next/link";

type VlogCardProps = {
  id: number;
  title: string;
  image: string;
  creator: string;
  views: string;
  time: string;
};

export default function VlogCard({
  id,
  title,
  image,
  creator,
  views,
  time,
}: VlogCardProps) {
  return (
    <Link href={`/watch/${id}`}>
      <div className="cursor-pointer group">

        {/* THUMBNAIL */}
        <div className="relative rounded-xl overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-[200px] object-cover group-hover:scale-105 transition duration-300"
          />

          {/* DURATION */}
          <span className="absolute bottom-2 right-2 bg-black/80 text-xs px-1.5 py-0.5 rounded">
            12:45
          </span>
        </div>

        {/* INFO */}
        <div className="mt-3 flex gap-3">

          {/* AVATAR */}
          <div className="w-9 h-9 bg-gray-500 rounded-full flex-shrink-0" />

          {/* TEXT */}
          <div>
            <p className="text-sm font-medium text-white line-clamp-2">
              {title}
            </p>

            <p className="text-xs text-gray-400 mt-1">
              {creator}
            </p>

            <p className="text-xs text-gray-400">
              {views} • {time}
            </p>
          </div>

        </div>

      </div>
    </Link>
  );
}