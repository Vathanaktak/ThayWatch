"use client";

import React, { useState } from "react";
import { Star, Heart, Play, Info, Clock, User } from "lucide-react";
import { Movie } from "../types";
import { WatchModal } from "@/features/home/components/WatchModal";

interface MovieCardProps {
  movie: Movie;
  isFavorite: boolean;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  onSelectMovie: (movie: Movie) => void;
  isDark?: boolean;
}

export function MovieCard({
  movie,
  isFavorite,
  onToggleFavorite,
  onSelectMovie,
  isDark = true,
}: MovieCardProps) {
  const [isWatchModalOpen, setIsWatchModalOpen] = useState(false);

  const homeMovieFormat = {
    id: movie.id,
    title: movie.title,
    year: movie.year,
    rating: movie.rating,
    genres: [movie.genre],
    duration: movie.duration,
    posterUrl: movie.posterUrl,
    backdropUrl: movie.backdropUrl,
    synopsis: movie.synopsis,
  };

  return (
    <>
      <div
        onClick={() => onSelectMovie(movie)}
        className={`group relative rounded-2xl overflow-hidden border transition-all duration-300 cursor-pointer hover:-translate-y-2 select-none flex flex-col ${
          isDark
            ? "bg-[#10121a] border-slate-800/80 hover:border-amber-500/50 hover:shadow-2xl hover:shadow-amber-500/15"
            : "bg-white border-slate-200 hover:border-amber-500/50 hover:shadow-xl hover:shadow-amber-500/10"
        }`}
      >
        {/* Poster Image Container */}
        <div className="relative aspect-[2/3] w-full overflow-hidden bg-slate-900">
          <img
            src={movie.posterUrl}
            alt={movie.title}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110 group-hover:brightness-90"
            loading="lazy"
          />

          {/* Rating Badge (Top Left) */}
          <div className="absolute top-2.5 left-2.5 z-10 flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md border border-white/10 text-amber-400 font-bold text-xs shadow-lg">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{movie.rating.toFixed(1)}</span>
          </div>

          {/* Favorite Button (Top Right) */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(movie.id, e);
            }}
            title={isFavorite ? "Remove from favorites" : "Add to favorites"}
            className={`absolute top-2.5 right-2.5 z-20 p-2 rounded-xl backdrop-blur-md transition-all active:scale-90 cursor-pointer ${
              isFavorite
                ? "bg-amber-500 text-slate-950 shadow-md shadow-amber-500/30 scale-105"
                : isDark
                ? "bg-slate-950/60 text-slate-300 hover:text-white hover:bg-slate-950/80 border border-white/10"
                : "bg-white/80 text-slate-700 hover:text-slate-900 hover:bg-white border border-slate-200"
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isFavorite ? "fill-slate-950" : ""}`} />
          </button>

          {/* Hover Overlay with Action Buttons */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3.5 z-10">
            {/* Top spacing */}
            <div className="h-6" />

            {/* Central Pulsing Play Button */}
            <div className="flex items-center justify-center my-auto">
              <div className="relative">
                <div className="absolute -inset-2 rounded-full bg-amber-500/30 animate-ping opacity-0 group-hover:opacity-60 transition-opacity duration-300" />
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsWatchModalOpen(true);
                  }}
                  className="relative w-11 h-11 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 flex items-center justify-center shadow-xl shadow-amber-500/40 transform scale-75 group-hover:scale-100 transition-all duration-300 active:scale-90"
                >
                  <Play className="w-5 h-5 fill-slate-950 translate-x-0.5" />
                </div>
              </div>
            </div>

            {/* Slide-up Action Controls */}
            <div className="transform translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 flex items-center gap-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsWatchModalOpen(true);
                }}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/25 transition-transform active:scale-95"
              >
                <Play className="w-3.5 h-3.5 fill-slate-950" />
                <span>Watch</span>
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectMovie(movie);
                }}
                className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-white backdrop-blur-md border border-white/20 transition-all hover:scale-105"
                title="Movie Details"
              >
                <Info className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Card Info Details */}
        <div className="p-3.5 space-y-1.5 flex-1 flex flex-col justify-between">
          <div>
            <h3
              className={`text-sm font-bold truncate group-hover:text-amber-500 dark:group-hover:text-amber-400 transition-colors ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              {movie.title}
            </h3>

            <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate flex items-center gap-1 mt-0.5">
              <User className="w-3 h-3 text-slate-400" />
              <span>{movie.director}</span>
            </p>
          </div>

          <div
            className={`flex items-center justify-between text-xs pt-1 border-t ${
              isDark ? "border-slate-800/60 text-slate-400" : "border-slate-100 text-slate-600"
            }`}
          >
            <div className="flex items-center gap-1.5 text-[11px]">
              <span>{movie.year}</span>
              <span>•</span>
              <span className="flex items-center gap-0.5">
                <Clock className="w-2.5 h-2.5" />
                {movie.duration}
              </span>
            </div>

            <span
              className={`px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wider ${
                isDark
                  ? "bg-amber-500/10 border border-amber-500/20 text-amber-400"
                  : "bg-amber-50 border border-amber-200 text-amber-700"
              }`}
            >
              {movie.genre}
            </span>
          </div>
        </div>
      </div>

      {/* Watch / Trailer Modal */}
      <WatchModal
        movie={homeMovieFormat}
        isOpen={isWatchModalOpen}
        onClose={() => setIsWatchModalOpen(false)}
      />
    </>
  );
}