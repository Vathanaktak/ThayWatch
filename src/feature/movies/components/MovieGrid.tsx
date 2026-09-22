import React from "react";
import { Movie } from "../types";
import { MovieCard } from "./MovieCard";

interface MovieGridProps {
  movies: Movie[];
  favorites: string[];
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  onSelectMovie: (movie: Movie) => void;
  isDark: boolean;
}

export function MovieGrid({
  movies,
  favorites,
  onToggleFavorite,
  onSelectMovie,
  isDark,
}: MovieGridProps) {
  if (movies.length === 0) {
    return (
      <div
        className={`text-center py-20 border border-dashed rounded-2xl ${isDark ? "border-slate-800 bg-slate-900/30" : "border-slate-200 bg-slate-50"}`}
      >
        <p
          className={`text-sm ${isDark ? "text-slate-400" : "text-slate-600"}`}
        >
          No movies match your active filters.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          isFavorite={favorites.includes(movie.id)}
          onToggleFavorite={onToggleFavorite}
          onSelectMovie={onSelectMovie}
          isDark={isDark}
        />
      ))}
    </div>
  );
}
