"use client";

import React from "react";
import { Film, Sparkles } from "lucide-react";
import { Movie } from "../types";
import { MovieCard } from "./MovieCard";

interface MovieGridProps {
  movies: Movie[];
  favorites: string[];
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  onSelectMovie: (movie: Movie) => void;
  isDark?: boolean;
}

export function MovieGrid({
  movies,
  favorites,
  onToggleFavorite,
  onSelectMovie,
  isDark = true,
}: MovieGridProps) {
  if (movies.length === 0) {
    return (
      <div
        className={`text-center py-20 px-4 border border-dashed rounded-3xl flex flex-col items-center justify-center gap-3 ${
          isDark
            ? "border-slate-800 bg-slate-900/30 text-slate-300"
            : "border-slate-200 bg-slate-50 text-slate-700"
        }`}
      >
        <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500">
          <Film className="w-7 h-7" />
        </div>
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            No movies match your filters
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm">
            Try adjusting your genre, release year, or rating thresholds to discover more titles.
          </p>
        </div>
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
