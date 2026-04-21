"use client";

import MovieCard from "./MovieCard";

type Props = {
  title: string;
  movies: string[];
};

export default function MovieRow({ title, movies }: Props) {
  return (
    <div className="mb-10">

      {/* Row Title */}
      <h2 className="text-xl font-semibold mb-4 px-6">
        {title}
      </h2>

      {/* Scroll Row */}
      <div className="flex gap-4 px-6 overflow-x-auto scrollbar-hide">
        {movies.map((img, i) => (
          <MovieCard
            key={i}
            image={img}
            title={`Movie ${i + 1}`}
          />
        ))}
      </div>

    </div>
  );
}