"use client";

import { Star, Trash2 } from "lucide-react";

import type { MovieCategory, ProfileMovie } from "../types";
import { useMovieTitle } from "@/features/movies/translateMovie";

interface MovieCardProps {
  movie: ProfileMovie;
  isDark: boolean;
  category: MovieCategory;
  onRemove: (category: MovieCategory, id: number) => void;
}

export function MovieCard({
  movie,
  isDark,
  category,
  onRemove,
}: MovieCardProps) {
  const translateTitle = useMovieTitle();
  const displayTitle = translateTitle(movie.title);

  return (
    <div
      className={`group rounded-xl overflow-hidden border transition-all duration-200 relative ${
        isDark
          ? "bg-[#171724] border-gray-800/80"
          : "bg-white border-slate-200 shadow-sm"
      }`}
    >
      <div className="aspect-[2/3] w-full relative overflow-hidden bg-gray-900">
        <img
          src={movie.image}
          alt={displayTitle}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-3">
          <button
            onClick={() => onRemove(category, movie.id)}
            className="p-2 rounded-lg bg-red-600/90 text-white hover:bg-red-600 transition-colors shadow-lg"
            title="Remove from list"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        <div className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-amber-400 text-xs font-bold flex items-center gap-1">
          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
          <span>{movie.rating}</span>
        </div>
      </div>

      <div className="p-3">
        <h4
          className={`text-sm font-bold truncate ${isDark ? "text-gray-100" : "text-slate-800"}`}
        >
          {displayTitle}
        </h4>
        <div className="flex items-center justify-between text-xs mt-1 text-gray-400">
          <span>{movie.year}</span>
          <span className="text-amber-500/80 font-medium">{movie.genre}</span>
        </div>
      </div>
    </div>
  );
}
