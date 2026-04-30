"use client";

type MovieCardProps = {
  image: string;
  title: string;
};

export default function MovieCard({ image, title }: MovieCardProps) {
  return (
    <div className="w-[250px] flex-shrink-0 cursor-pointer group">

      <div className="relative rounded-lg overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-[360px] object-cover group-hover:scale-110 transition duration-300"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition" />
      </div>

      {/* Title */}
      <p className="text-sm mt-2 text-gray-300 group-hover:text-white">
        {title}
      </p>

    </div>
  );
}

