"use client";

import LayoutWrapper from "@/components/LayoutWrapper";
import MovieRow from "@/components/MovieRow";

const movies = [
  "/images/movie-1.jpg",
  "/images/movie-2.jpg",
  "/images/movie-3.jpg",
  "/images/movie-4.webp",
  "/images/movie-5.jpg",
  "/images/movie-6.jpg",
  "/images/movie-7.jpg",
];

export default function MoviesPage() {
  return (
    <div className="pt-6">
<LayoutWrapper>
      {/* HEADER */}
      <h1 className="text-2xl font-semibold mb-6 px-6">
        Movies
      </h1>

      {/* ROWS */}
      <MovieRow title=" Trending Now" movies={movies} />
      <MovieRow title=" Action Movies" movies={movies} />
      <MovieRow title=" Romantic Picks" movies={movies} />
      <MovieRow title=" Comedy" movies={movies} />
</LayoutWrapper>
    </div>
  );
}