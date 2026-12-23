"use client";

import { Star } from "lucide-react";
import { MovieGridItem } from "../types";
import { useMovieTitle } from "../translateMovie";

interface MovieGridCardProps {
  movie: MovieGridItem;
  onClick?: () => void;
  isDark?: boolean;
}

export function MovieGridCard({
  movie,
  onClick,
  isDark = true,
}: MovieGridCardProps) {
  const translateTitle = useMovieTitle();
  const displayTitle = translateTitle(movie.title);

  return (
    <div
      onClick={onClick}
      className={`group flex flex-col justify-between relative aspect-[2/3] w-full rounded-2xl overflow-hidden shadow-lg cursor-pointer border transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl ${
        isDark
          ? "bg-slate-900 border-slate-800/80 hover:border-slate-700"
          : "bg-white border-slate-200 hover:border-slate-300"
      }`}
    >
      {/* Background Poster Image */}
      {movie.posterUrl ? (
        <img
          src={movie.posterUrl}
          alt={displayTitle}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-b from-slate-800 to-slate-950" />
      )}

      {/* Top Rating Badge */}
      <div className="relative z-10 p-3">
        <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-950/80 backdrop-blur-md border border-white/10 text-amber-400 font-bold text-[11px]">
          <Star className="w-3 h-3 fill-amber-400" />
          <span>{movie.rating.toFixed(1)}</span>
        </div>
      </div>

      {/* Bottom Gradient Overlay & Details */}
      <div className="relative z-10 p-4 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent flex flex-col justify-end space-y-1">
        <h3 className="text-sm font-semibold text-white tracking-wide group-hover:text-amber-400 transition-colors line-clamp-1">
          {displayTitle}
        </h3>
        <p
          className={`text-[11px] font-medium ${isDark ? "text-slate-400" : "text-slate-300"}`}
        >
          {movie.year}
        </p>
      </div>
    </div>
  );
}
