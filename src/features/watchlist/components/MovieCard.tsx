"use client";

import React, { useState } from "react";
import { Star, Trash2, Play } from "lucide-react";
import { Movie } from "../types";
import { WatchModal } from "@/features/home/components/WatchModal";
import { useMovieTitle } from "@/features/movies/translateMovie";

interface MovieCardProps {
  movie: Movie;
  isFavorite: boolean;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  onSelectMovie: (movie: Movie) => void;
  isDark?: boolean;
}

export function MovieCard({
  movie,
  onToggleFavorite,
}: MovieCardProps) {
  const [isWatchModalOpen, setIsWatchModalOpen] = useState(false);
  const translateTitle = useMovieTitle();
  const displayTitle = translateTitle(movie.title);

  const homeMovieFormat = {
    id: movie.id,
    title: movie.title,
    year: movie.year,
    rating: movie.rating,
    genres: [movie.genre],
    posterUrl: movie.posterUrl,
    synopsis: movie.overview,
  };

  return (
    <>
      <div
        onClick={() => setIsWatchModalOpen(true)}
        className="group rounded-2xl overflow-hidden bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 hover:border-amber-500/50 transition-all cursor-pointer select-none flex flex-col"
      >
        <div className="relative aspect-[2/3] w-full overflow-hidden bg-slate-900">
          <img
            src={movie.posterUrl}
            alt={displayTitle}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />

          <div className="absolute top-2.5 left-2.5 z-10 flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-950/80 text-amber-400 font-bold text-xs">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            <span>{movie.rating.toFixed(1)}</span>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(movie.id, e);
            }}
            title="Remove from Watchlist"
            className="absolute top-2.5 right-2.5 z-20 p-1.5 rounded-lg bg-slate-950/75 hover:bg-rose-500 text-slate-200 hover:text-white transition-colors cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>

          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <div className="w-11 h-11 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shadow-lg">
              <Play className="w-5 h-5 fill-slate-950 ml-0.5" />
            </div>
          </div>
        </div>

        <div className="p-3.5 space-y-1 flex-1 flex flex-col justify-between">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white truncate group-hover:text-amber-500 transition-colors">
            {displayTitle}
          </h3>

          <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>{movie.year}</span>
            <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[11px] font-medium text-slate-700 dark:text-slate-300">
              {movie.genre}
            </span>
          </div>
        </div>
      </div>

      <WatchModal
        movie={homeMovieFormat}
        isOpen={isWatchModalOpen}
        onClose={() => setIsWatchModalOpen(false)}
      />
    </>
  );
}
