"use client";

import React, { useState, useEffect } from "react";
import { Star, Play, Bookmark, Clock, Sparkles } from "lucide-react";
import { Movie } from "@/features/home/type";
import { WatchModal } from "./WatchModal";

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

  // Check if movie is already in watchlist
  useEffect(() => {
    try {
      const raw = localStorage.getItem("ThayWatch_watchlist");
      const list: Array<{ id: string; title: string }> = raw
        ? JSON.parse(raw)
        : [];
      setIsBookmarked(
        list.some((item) => item.id === movie.id || item.title === movie.title),
      );
    } catch {
      setIsBookmarked(false);
    }
  }, [movie]);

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

      let updated;
      if (exists) {
        updated = list.filter(
          (item) => item.id !== movie.id && item.title !== movie.title,
        );
        setIsBookmarked(false);
      } else {
        updated = [
          ...list,
          {
            id: movie.id,
            title: movie.title,
            year: movie.year,
            rating: movie.rating || 8.0,
            genre: movie.genres?.[0] || "Film",
            posterUrl: movie.posterUrl,
            overview: movie.synopsis || "An extraordinary cinematic journey.",
          },
        ];
        setIsBookmarked(true);
      }

      localStorage.setItem("ThayWatch_watchlist", JSON.stringify(updated));
      window.dispatchEvent(new Event("storage"));
      window.dispatchEvent(new Event("ThayWatch-session-changed"));
    } catch (err) {
      console.error(err);
    }
  };

  const handleOpenWatch = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsWatchModalOpen(true);
  };

  return (
    <>
      <div
        onClick={handleOpenWatch}
        className={`group relative flex flex-col gap-2 cursor-pointer transition-transform duration-300 hover:-translate-y-2 select-none ${className}`}
      >
        {/* Poster Wrapper with Layered Hover Effects */}
        <div className="relative aspect-[2/3] w-full rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-md group-hover:shadow-2xl group-hover:shadow-amber-500/20 dark:group-hover:shadow-amber-500/15 group-hover:border-amber-500/50 transition-all duration-300">
          {/* Main Poster Image with Smooth Zoom */}
          <img
            src={movie.posterUrl}
            alt={movie.title}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110 group-hover:brightness-90"
            loading="lazy"
          />

          {/* Static Corner Badges */}
          <div className="absolute top-2 left-2 z-10 flex items-center gap-1">
            {showSoonBadge ? (
              <span className="px-2 py-0.5 rounded-md bg-indigo-600/90 text-white font-bold text-[10px] tracking-wide shadow-md backdrop-blur-md">
                SOON
              </span>
            ) : movie.rating > 0 ? (
              <div className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-slate-950/75 backdrop-blur-md text-amber-400 font-bold text-[11px] border border-white/10 shadow-sm">
                <Star className="w-3 h-3 fill-amber-400" />
                <span>{movie.rating}</span>
              </div>
            ) : null}
          </div>

          {/* Quick Bookmark Button (Top Right) */}
          <div className="absolute top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <button
              type="button"
              onClick={toggleBookmark}
              title={
                isBookmarked ? "Remove from Watchlist" : "Save to Watchlist"
              }
              className={`p-1.5 rounded-lg backdrop-blur-md transition-all active:scale-90 cursor-pointer ${
                isBookmarked
                  ? "bg-amber-500 text-slate-950 shadow-md shadow-amber-500/30"
                  : "bg-slate-950/70 hover:bg-amber-500 text-white hover:text-slate-950 border border-white/10"
              }`}
            >
              <Bookmark
                className={`w-3.5 h-3.5 ${isBookmarked ? "fill-current" : ""}`}
              />
            </button>
          </div>

          {/* Rich Dark Gradient Overlay on Hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/50 to-slate-950/20 opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-[1px] flex flex-col justify-between p-3">
            <div className="h-6" /> {/* Top spacing */}
            {/* Central Animated Play Bubble */}
            <div className="flex items-center justify-center my-auto">
              <div className="relative">
                {/* Ping wave animation */}
                <div className="absolute -inset-2 rounded-full bg-amber-500/30 animate-ping opacity-0 group-hover:opacity-60 transition-opacity duration-300" />

                {/* Floating Play Button */}
                <div className="relative w-12 h-12 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shadow-xl shadow-amber-500/40 transform scale-75 group-hover:scale-100 transition-all duration-300 ease-out group-hover:bg-amber-400">
                  <Play className="w-5 h-5 fill-slate-950 translate-x-0.5" />
                </div>
              </div>
            </div>
            {/* Slide-up Watch Action Button */}
            <div className="transform translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ease-out space-y-1">
              <button
                type="button"
                onClick={handleOpenWatch}
                className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/30 transition-transform active:scale-95 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-slate-950" />
                <span>Watch</span>
              </button>
            </div>
          </div>
        </div>

        {/* Text Information Below Card */}
        <div className="space-y-0.5 px-0.5">
          <h3 className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100 truncate group-hover:text-amber-500 dark:group-hover:text-amber-400 transition-colors">
            {movie.title}
          </h3>

          <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
            <span>{movie.year}</span>
            {movie.duration && (
              <>
                <span>•</span>
                <span>{movie.duration}</span>
              </>
            )}
            {movie.genres && movie.genres.length > 0 && (
              <>
                <span>•</span>
                <span className="truncate">{movie.genres[0]}</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Modal for Watching / Trailer */}
      <WatchModal
        movie={movie}
        isOpen={isWatchModalOpen}
        onClose={() => setIsWatchModalOpen(false)}
      />
    </>
  );
}
