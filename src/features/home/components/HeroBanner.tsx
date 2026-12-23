"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  Play,
  Bookmark,
  Heart,
  Star,
  ChevronLeft,
  ChevronRight,
  Clock,
  Sparkles,
} from "lucide-react";
import { Movie } from "@/features/home/type";
import { FEATURED_HERO_MOVIES, HERO_MOVIE } from "@/features/home/mock-up";
import { WatchModal } from "./WatchModal";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "@/i18n/navigation";
import { useMovieTitle } from "@/features/movies/translateMovie";

interface HeroBannerProps {
  movie?: Movie;
  movies?: Movie[];
}

export function HeroBanner({ movie, movies }: HeroBannerProps) {
  const t = useTranslations("home");
  // Candidate pool of movies to cycle through
  const heroMovies = useMemo(() => {
    if (movies && movies.length > 0) return movies;
    if (movie) {
      const others = FEATURED_HERO_MOVIES.filter((m) => m.id !== movie.id);
      return [movie, ...others];
    }
    return FEATURED_HERO_MOVIES;
  }, [movie, movies]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isWatchModalOpen, setIsWatchModalOpen] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const currentMovie = heroMovies[currentIndex] || heroMovies[0] || HERO_MOVIE;
  const nextIndex = (currentIndex + 1) % heroMovies.length;
  const nextMovie = heroMovies[nextIndex] || heroMovies[0] || HERO_MOVIE;
  const translateTitle = useMovieTitle();
  const currentTitle = translateTitle(currentMovie.title);
  const nextTitle = translateTitle(nextMovie.title);
  const secondsRemaining = Math.max(1, Math.ceil((100 - progress) / 10));

  // 10-second timer to advance to next movie
  useEffect(() => {
    if (isPaused || heroMovies.length <= 1) return;

    const intervalTime = 100; // updates every 100ms
    const step = (intervalTime / 10000) * 100; // 10000ms = 10 seconds

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setCurrentIndex((current) => (current + 1) % heroMovies.length);
          return 0;
        }
        return prev + step;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [isPaused, heroMovies.length]);

  // Sync watchlist status when currentMovie changes
  useEffect(() => {
    try {
      const raw = localStorage.getItem("ThayWatch_watchlist");
      const list: Array<{ id: string; title: string }> = raw
        ? JSON.parse(raw)
        : [];
      setIsBookmarked(
        list.some(
          (m) => m.id === currentMovie.id || m.title === currentMovie.title,
        ),
      );
    } catch {
      setIsBookmarked(false);
    }
  }, [currentMovie]);

  const handleSelectMovie = (index: number) => {
    setCurrentIndex(index);
    setProgress(0);
  };

  const handleNext = () => {
    handleSelectMovie(nextIndex);
  };

  const handlePrev = () => {
    const prevIndex =
      (currentIndex - 1 + heroMovies.length) % heroMovies.length;
    handleSelectMovie(prevIndex);
  };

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
        (m) => m.id === currentMovie.id || m.title === currentMovie.title,
      );

      let updated;
      if (exists) {
        updated = list.filter(
          (m) => m.id !== currentMovie.id && m.title !== currentMovie.title,
        );
        setIsBookmarked(false);
      } else {
        updated = [
          ...list,
          {
            id: currentMovie.id,
            title: currentMovie.title,
            year: currentMovie.year,
            rating: currentMovie.rating || 8.0,
            genre: currentMovie.genres?.[0] || "Film",
            posterUrl: currentMovie.posterUrl,
            overview:
              currentMovie.synopsis || "An extraordinary cinematic journey.",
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

  return (
    <>
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="group/banner relative w-full rounded-3xl overflow-hidden bg-slate-900 text-white min-h-[460px] md:min-h-[520px] flex items-end p-6 sm:p-10 border border-slate-200/10 dark:border-slate-800 shadow-2xl transition-all"
      >
        {/* Animated Background Backdrop with Crossfade */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentMovie.id}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="absolute inset-0 bg-cover bg-center filter brightness-50 contrast-125"
            style={{
              backgroundImage: `url(${currentMovie.backdropUrl || currentMovie.posterUrl})`,
            }}
          />
        </AnimatePresence>

        {/* Ambient Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/35 to-transparent" />

        {/* Top Badges & Arrow Controls */}
        <div className="absolute top-5 left-6 right-6 z-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 font-bold text-xs border border-amber-500/30 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 fill-amber-400" />
              {t("featuredSpotlight")}
            </span>
          </div>

          {/* Previous / Next Arrow Controls */}
          <div className="flex items-center gap-1.5 opacity-80 group-hover/banner:opacity-100 transition-opacity">
            <button
              type="button"
              onClick={handlePrev}
              className="p-2 rounded-xl bg-slate-950/60 hover:bg-slate-900 border border-white/10 text-white backdrop-blur-md transition-all active:scale-90 cursor-pointer"
              title="Previous Spotlight"
              aria-label="Previous Spotlight"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="p-2 rounded-xl bg-slate-950/60 hover:bg-slate-900 border border-white/10 text-white backdrop-blur-md transition-all active:scale-90 cursor-pointer"
              title={`Next: ${nextTitle}`}
              aria-label={`Next: ${nextTitle}`}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Hero Content Wrapper */}
        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 w-full">
          {/* Current Movie Details */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentMovie.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="flex flex-col sm:flex-row items-center sm:items-end gap-6 flex-1 max-w-2xl"
            >
              {/* Poster Thumbnail */}
              <div className="hidden sm:block w-36 h-52 md:w-44 md:h-64 rounded-2xl overflow-hidden shadow-2xl shrink-0 border border-white/15 ring-2 ring-black/40">
                <img
                  src={currentMovie.posterUrl}
                  alt={currentTitle}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              {/* Movie Info */}
              <div className="space-y-3.5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-300">
                  {currentMovie.genres?.map((genre) => (
                    <span
                      key={genre}
                      className="px-2.5 py-1 rounded-full bg-slate-800/80 border border-slate-700/60 backdrop-blur-sm"
                    >
                      {genre}
                    </span>
                  ))}
                  <span>{currentMovie.year}</span>
                  {currentMovie.duration && (
                    <>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-400" />
                        {currentMovie.duration}
                      </span>
                    </>
                  )}
                  {currentMovie.rating > 0 && (
                    <div className="flex items-center gap-1 text-amber-400 font-bold ml-1 px-2 py-0.5 rounded-md bg-amber-500/10 border border-amber-500/20">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>{currentMovie.rating}</span>
                    </div>
                  )}
                </div>

                <h1 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight text-white drop-shadow-md">
                  {currentTitle}
                </h1>

                <p className="text-xs sm:text-sm text-slate-300 line-clamp-3 leading-relaxed">
                  {currentMovie.synopsis}
                </p>

                {/* Action Controls */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setIsWatchModalOpen(true)}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm transition-all shadow-lg shadow-amber-500/30 active:scale-95 cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-slate-950" />
                    {t("watchTrailer")}
                  </button>

                  <button
                    type="button"
                    onClick={toggleWatchlist}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                      isBookmarked
                        ? "bg-amber-500 text-slate-950 border-amber-500 shadow-md shadow-amber-500/20"
                        : "bg-slate-800/80 hover:bg-slate-700/80 text-white border-slate-700/60 backdrop-blur-sm"
                    }`}
                  >
                    <Bookmark
                      className={`w-4 h-4 ${isBookmarked ? "fill-current" : ""}`}
                    />
                    {isBookmarked ? t("inWatchlist") : t("addToWatchlist")}
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsLiked(!isLiked)}
                    className={`p-2.5 rounded-xl border backdrop-blur-sm transition-all active:scale-90 cursor-pointer ${
                      isLiked
                        ? "bg-rose-500/20 border-rose-500/40 text-rose-500"
                        : "bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 hover:text-rose-400 border-slate-700/60"
                    }`}
                    title={isLiked ? "Unlike" : "Like"}
                    aria-label="Like movie"
                  >
                    <Heart
                      className={`w-4 h-4 ${isLiked ? "fill-current text-rose-500" : ""}`}
                    />
                  </button>

                  {/* Mobile "Next Movie" quick jump button */}
                  <button
                    type="button"
                    onClick={handleNext}
                    className="flex lg:hidden items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-white/10 text-xs font-semibold text-slate-300 hover:text-white transition-colors"
                  >
                    <span className="text-amber-400 font-bold">{t("next")}</span>
                    <span className="truncate max-w-[110px]">
                      {nextTitle}
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 text-amber-400" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Up Next Movie Preview Card (Desktop) */}
          <div
            onClick={handleNext}
            className="hidden lg:flex flex-col gap-2.5 p-3.5 rounded-2xl bg-slate-950/75 hover:bg-slate-950/95 border border-white/15 hover:border-amber-500/50 backdrop-blur-md shadow-2xl transition-all duration-300 hover:scale-[1.03] cursor-pointer w-64 shrink-0 group/next select-none"
            title={`Click to switch to ${nextTitle}`}
          >
            <div className="flex items-center justify-between text-[11px] font-bold">
              <span className="flex items-center gap-1.5 uppercase tracking-wider text-amber-400">
                <Sparkles className="w-3 h-3 fill-amber-400" />
                {t("upNextIn", { seconds: secondsRemaining })}
              </span>
              <span className="p-1 rounded-full bg-slate-800 group-hover/next:bg-amber-500 group-hover/next:text-slate-950 text-white transition-colors">
                <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative w-14 h-20 rounded-xl overflow-hidden shrink-0 border border-white/10 shadow-md">
                <img
                  src={nextMovie.posterUrl}
                  alt={nextTitle}
                  className="w-full h-full object-cover group-hover/next:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/30 group-hover/next:bg-black/10 transition-colors flex items-center justify-center">
                  <Play className="w-4 h-4 fill-white text-white opacity-85 group-hover/next:opacity-100 group-hover/next:scale-110 transition-all" />
                </div>
              </div>

              <div className="min-w-0 flex-1">
                <h4 className="text-xs font-bold text-white truncate group-hover/next:text-amber-400 transition-colors">
                  {nextTitle}
                </h4>
                <p className="text-[11px] text-slate-400 truncate mt-0.5">
                  {nextMovie.genres?.[0] || "Featured"} • {nextMovie.year}
                </p>
                {nextMovie.rating > 0 && (
                  <div className="flex items-center gap-1 text-[11px] text-amber-400 font-semibold mt-1">
                    <Star className="w-3 h-3 fill-amber-400" />
                    <span>{nextMovie.rating}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Next Movie Auto-Rotation Progress Bar */}
            <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden mt-0.5">
              <div
                className="h-full bg-amber-500 transition-all duration-100 ease-linear rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Interactive Pagination Dots at bottom */}
        <div className="absolute bottom-4 left-6 z-20 hidden sm:flex items-center gap-2">
          {heroMovies.map((m, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => handleSelectMovie(idx)}
                className={`transition-all rounded-full cursor-pointer overflow-hidden relative ${
                  isActive
                    ? "w-8 h-2 bg-slate-700"
                    : "w-2 h-2 bg-slate-600/80 hover:bg-slate-400"
                }`}
                title={`Jump to ${translateTitle(m.title)}`}
                aria-label={`Jump to ${translateTitle(m.title)}`}
              >
                {isActive && (
                  <div
                    className="h-full bg-amber-500 transition-all duration-100 ease-linear rounded-full"
                    style={{ width: `${progress}%` }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Bottom subtle progress line */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-800/50 overflow-hidden">
          <div
            className="h-full bg-amber-500 transition-all duration-100 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Trailer Watch Modal */}
      <WatchModal
        movie={currentMovie}
        isOpen={isWatchModalOpen}
        onClose={() => setIsWatchModalOpen(false)}
      />
    </>
  );
}
