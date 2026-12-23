"use client";

import React, { useEffect, useState } from "react";
import {
  X,
  Play,
  Star,
  Bookmark,
  Share2,
  Check,
  Clock,
  Film,
} from "lucide-react";
import { Movie } from "@/features/home/type";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "@/i18n/navigation";
import { useMovieTitle } from "@/features/movies/translateMovie";

interface WatchModalProps {
  movie: Movie | null;
  isOpen: boolean;
  onClose: () => void;
}

export function WatchModal({ movie, isOpen, onClose }: WatchModalProps) {
  const t = useTranslations("genres");
  const translateTitle = useMovieTitle();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!movie || !isOpen) return;

    // Check if in watchlist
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

    setIsPlaying(true);
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [movie, isOpen, onClose]);

  if (!isOpen || !movie) return null;

  const displayTitle = translateTitle(movie.title);

  const toggleWatchlist = () => {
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
            genre: movie.genres?.[0] || "Action",
            posterUrl: movie.posterUrl,
            overview:
              movie.synopsis ||
              "An epic cinematic story packed with thrilling twists and unforgettable characters.",
          },
        ];
        setIsBookmarked(true);
      }

      localStorage.setItem("ThayWatch_watchlist", JSON.stringify(updated));
      window.dispatchEvent(new Event("storage"));
      window.dispatchEvent(new Event("ThayWatch-session-changed"));
    } catch (e) {
      console.error(e);
    }
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 15 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="relative w-full max-w-3xl bg-[#0f1117] border border-slate-800 rounded-3xl overflow-hidden shadow-2xl z-10 my-auto text-slate-100 flex flex-col"
        >
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-950/70 hover:bg-slate-800 text-white backdrop-blur-md border border-white/10 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Video Preview Header / Player */}
          <div className="relative aspect-video w-full bg-black overflow-hidden flex items-center justify-center">
            {isPlaying ? (
              <iframe
                src="https://www.youtube-nocookie.com/embed/iO-dPbpn-1Y?autoplay=1&mute=0&controls=1&modestbranding=1&rel=0"
                title={`${displayTitle} Video`}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            ) : (
              <div className="relative w-full h-full">
                <img
                  src={movie.backdropUrl || movie.posterUrl}
                  alt={displayTitle}
                  className="w-full h-full object-cover brightness-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f1117] via-transparent to-black/40" />

                <button
                  type="button"
                  onClick={() => setIsPlaying(true)}
                  className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 flex items-center justify-center shadow-2xl shadow-amber-500/50 transition-transform hover:scale-110 active:scale-95 cursor-pointer"
                >
                  <Play className="w-7 h-7 fill-slate-950 translate-x-0.5" />
                </button>
              </div>
            )}
          </div>

          {/* Details & Actions Footer */}
          <div className="p-5 sm:p-7 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-1.5">
                  <span className="px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-400 font-bold border border-amber-500/20">
                    HD 4K
                  </span>
                  {movie.rating > 0 && (
                    <span className="flex items-center gap-1 font-bold text-amber-400">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      {movie.rating}
                    </span>
                  )}
                  <span>•</span>
                  <span>{movie.year}</span>
                  {movie.duration && (
                    <>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {movie.duration}
                      </span>
                    </>
                  )}
                  {movie.genres && movie.genres.length > 0 && (
                    <>
                      <span>•</span>
                      <span>{movie.genres.join(", ")}</span>
                    </>
                  )}
                </div>

                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                  {displayTitle}
                </h2>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={toggleWatchlist}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                    isBookmarked
                      ? "bg-amber-500 text-slate-950 border-amber-500 shadow-md shadow-amber-500/20"
                      : "bg-slate-800/80 hover:bg-slate-700 text-slate-200 border-slate-700 hover:border-slate-600"
                  }`}
                >
                  <Bookmark
                    className={`w-4 h-4 ${isBookmarked ? "fill-current" : ""}`}
                  />
                  <span>
                    {isBookmarked ? t("inWatchlistBtn") : t("watchlistBtn")}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleShare}
                  className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors cursor-pointer"
                  title={t("shareLink")}
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Share2 className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Synopsis */}
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
              {movie.synopsis || t("defaultSynopsis")}
            </p>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
