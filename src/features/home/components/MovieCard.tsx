"use client";

import React, { useState, useEffect } from "react";
import { Star, Play, Bookmark } from "lucide-react";
import { Movie } from "@/features/home/type";
import { WatchModal } from "./WatchModal";
import { useMovieTitle } from "@/features/movies/translateMovie";

interface MovieCardProps {
  movie: Movie;
  className?: string;
  showSoonBadge?: boolean;
}

export function MovieCard({
  movie,
  className = "w-36 sm:w-44 shrink-0",
  showSoonBadge = false,
}: MovieCardProps) {
  const [isWatchModalOpen, setIsWatchModalOpen] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const translateTitle = useMovieTitle();
  const displayTitle = translateTitle(movie.title);

  useEffect(() => {
    const syncWatchlist = () => {
      try {
        const raw = localStorage.getItem("ThayWatch_watchlist");
        const list: Array<{ id: string; title: string }> = raw
          ? JSON.parse(raw)
          : [];
        setIsBookmarked(
          list.some(
            (item) => item.id === movie.id || item.title === movie.title,
          ),
        );
      } catch {
        setIsBookmarked(false);
      }
    };

    syncWatchlist();
    window.addEventListener("storage", syncWatchlist);
    window.addEventListener("ThayWatch-session-changed", syncWatchlist);
    return () => {
      window.removeEventListener("storage", syncWatchlist);
      window.removeEventListener("ThayWatch-session-changed", syncWatchlist);
    };
  }, [movie.id, movie.title]);

  const toggleBookmark = (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const raw = localStorage.getItem("ThayWatch_watchlist");
      const list: Array<{
        id: string;
        title: string;
        year?: number;
        rating?: number;
        genre?: string;
        posterUrl?: string;
        overview?: string;
      }> = raw ? JSON.parse(raw) : [];

      const exists = list.some(
        (item) => item.id === movie.id || item.title === movie.title,
      );

      const updated = exists
        ? list.filter(
            (item) => item.id !== movie.id && item.title !== movie.title,
          )
        : [
            ...list,
            {
              id: movie.id,
              title: movie.title,
              year: movie.year,
              rating: movie.rating || 8.0,
              genre: movie.genres?.[0] || "Film",
              posterUrl: movie.posterUrl,
              overview:
                movie.synopsis || "An extraordinary cinematic journey.",
            },
          ];

      setIsBookmarked(!exists);
      localStorage.setItem("ThayWatch_watchlist", JSON.stringify(updated));
      window.dispatchEvent(new Event("storage"));
      window.dispatchEvent(new Event("ThayWatch-session-changed"));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <div
        onClick={() => setIsWatchModalOpen(true)}
        className={`group flex flex-col gap-2 cursor-pointer select-none ${className}`}
      >
        <div className="relative aspect-[2/3] w-full rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 group-hover:border-amber-500/50 transition-colors">
          <img
            src={movie.posterUrl}
            alt={displayTitle}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />

          {/* Rating or Soon Badge */}
          <div className="absolute top-2 left-2 z-10">
            {showSoonBadge ? (
              <span className="px-2 py-0.5 rounded-md bg-slate-950/85 text-amber-400 font-bold text-[10px] tracking-wide">
                SOON
              </span>
            ) : movie.rating > 0 ? (
              <div className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-950/80 text-amber-400 font-bold text-[11px]">
                <Star className="w-3 h-3 fill-amber-400" />
                <span>{movie.rating}</span>
              </div>
            ) : null}
          </div>

          {/* Bookmark Button */}
          <button
            type="button"
            onClick={toggleBookmark}
            title={
              isBookmarked ? "Remove from Watchlist" : "Save to Watchlist"
            }
            className={`absolute top-2 right-2 z-20 p-1.5 rounded-lg transition-all cursor-pointer ${
              isBookmarked
                ? "bg-amber-500 text-slate-950 opacity-100"
                : "bg-slate-950/75 text-white hover:bg-amber-500 hover:text-slate-950 opacity-0 group-hover:opacity-100"
            }`}
          >
            <Bookmark
              className={`w-3.5 h-3.5 ${isBookmarked ? "fill-current" : ""}`}
            />
          </button>

          {/* Clean Hover Play Overlay */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <div className="w-11 h-11 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shadow-lg">
              <Play className="w-5 h-5 fill-slate-950 ml-0.5" />
            </div>
          </div>
        </div>

        <div className="space-y-0.5 px-0.5">
          <h3 className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100 truncate group-hover:text-amber-500 transition-colors">
            {displayTitle}
          </h3>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
            {movie.year}
            {movie.genres?.[0] ? ` • ${movie.genres[0]}` : ""}
          </p>
        </div>
      </div>

      <WatchModal
        movie={movie}
        isOpen={isWatchModalOpen}
        onClose={() => setIsWatchModalOpen(false)}
      />
    </>
  );
}
