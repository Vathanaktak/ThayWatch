"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Play,
  Crown,
  Flame,
  Star,
} from "lucide-react";
import { GlowBadge } from "@/components/ui/GlowBadge";
import { getStoredUser } from "@/features/auth/hooks/useLogin";
import { FilmCarouselItem } from "../types";
import { useTranslations } from "@/i18n/navigation";

interface SelectedFilmsArcProps {
  films: FilmCarouselItem[];
  activeIndex: number;
  onPrev: () => void;
  onNext: () => void;
  onSelectFilm?: (index: number) => void;
  onPlayFilm?: (film: FilmCarouselItem) => void;
}

export function SelectedFilmsArc({
  films,
  activeIndex,
  onPrev,
  onNext,
  onSelectFilm,
  onPlayFilm,
}: SelectedFilmsArcProps) {
  const router = useRouter();
  const t = useTranslations("landing");

  if (!films || films.length === 0) return null;

  const currentFilm = films[activeIndex] || films[0];
  const prevIndex = (activeIndex - 1 + films.length) % films.length;
  const nextIndex = (activeIndex + 1) % films.length;
  const prevFilm = films[prevIndex];
  const nextFilm = films[nextIndex];

  const handlePlayFilm = (film: FilmCarouselItem) => {
    const user = getStoredUser();
    if (!user) {
      router.push("/login");
      return;
    }
    onPlayFilm?.(film);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative w-full pt-8 pb-14 overflow-hidden flex flex-col items-center text-center"
    >
      {/* "SELECTED FILMS" header pill with chevron */}
      <div className="relative z-20 mb-8 space-y-2">
        <GlowBadge
          variant="primary"
          className="cursor-pointer px-6 py-2 shadow-md dark:shadow-[0_0_30px_rgba(255,0,85,0.6)] hover:scale-105 transition-transform"
        >
          <Flame className="w-3.5 h-3.5 text-rose-500 animate-pulse" />
          <span className="text-xs tracking-wider">{t("selectedSpotlight")}</span>
        </GlowBadge>

        <p className="text-xs text-slate-500 dark:text-slate-400">
          {t("spotlightSubtitle")}
        </p>

        <div className="flex justify-center pt-1">
          <ChevronDown className="w-4 h-4 text-rose-500 animate-bounce" />
        </div>
      </div>

      {/* Outer Curved Red/Orange Arc Container */}
      <div className="relative w-full max-w-4xl mx-auto flex items-center justify-center min-h-[420px] px-2">
        {/* Ambient atmospheric backdrop */}
        <div className="absolute inset-0 bg-radial from-rose-500/15 via-transparent to-transparent pointer-events-none blur-3xl opacity-70" />

        {/* Floating circular badge (Left - Trending Rank) */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="absolute left-4 sm:left-12 top-8 z-20 w-12 h-12 rounded-full bg-gradient-to-tr from-amber-500 to-rose-600 p-0.5 shadow-lg shadow-amber-500/20 hover:scale-110 transition-transform cursor-pointer"
          title="Trending Rank #1"
        >
          <div className="w-full h-full rounded-full bg-white dark:bg-[#160910] flex items-center justify-center text-amber-500 dark:text-amber-400">
            <span className="text-xs font-black italic">#1</span>
          </div>
        </motion.div>

        {/* Floating circular badge (Right - Crown Award) */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
          className="absolute right-4 sm:right-12 top-8 z-20 w-12 h-12 rounded-full bg-gradient-to-tr from-rose-500 to-amber-500 p-0.5 shadow-lg shadow-rose-500/20 hover:scale-110 transition-transform cursor-pointer"
          title="Top Rated Award"
        >
          <div className="w-full h-full rounded-full bg-white dark:bg-[#160910] flex items-center justify-center text-amber-500 dark:text-amber-400">
            <Crown className="w-5 h-5 fill-current" />
          </div>
        </motion.div>

        {/* Left Side Tilted Film (Clickable to jump previous) */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onPrev}
          title={`Switch to ${prevFilm.title}`}
          className="hidden sm:block absolute left-4 sm:left-8 bottom-8 -rotate-12 hover:-rotate-6 opacity-60 hover:opacity-100 transition-all duration-300 z-10 w-36 sm:w-44 aspect-[3/4] rounded-2xl overflow-hidden border border-slate-300 dark:border-rose-500/40 bg-slate-900 shadow-xl hover:shadow-2xl cursor-pointer group"
        >
          <Image
            src={prevFilm.posterUrl}
            alt={prevFilm.title}
            fill
            sizes="180px"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent p-3 flex flex-col justify-end text-left">
            <span className="text-[10px] text-amber-300 font-bold uppercase tracking-wider">
              {t("previous")}
            </span>
            <p className="text-xs font-bold text-white tracking-wider uppercase truncate">
              {prevFilm.title}
            </p>
          </div>
        </motion.div>

        {/* Center Main Featured Film Card with Play overlay */}
        <div className="relative z-20 w-60 sm:w-72 aspect-[3/4] rounded-3xl overflow-hidden border-2 border-rose-500/80 shadow-2xl shadow-rose-500/20 dark:shadow-[0_0_50px_rgba(244,63,94,0.4)] bg-slate-950 group">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentFilm.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="relative w-full h-full"
            >
              <Image
                src={currentFilm.posterUrl}
                alt={currentFilm.title}
                fill
                priority
                sizes="300px"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />

              {/* Gradient Overlay & Content */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-black/60 flex flex-col justify-between p-4 sm:p-5">
                {/* Top row with Korean title and rating badge */}
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] text-rose-300/90 font-medium tracking-wide truncate max-w-[170px]">
                    {currentFilm.koreanTitle || "인기 추천작"}
                  </p>

                  {currentFilm.rating && (
                    <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-300 text-[10px] font-bold">
                      <Star className="w-3 h-3 fill-amber-400" />
                      {currentFilm.rating}
                    </span>
                  )}
                </div>

                {/* Central Play Button */}
                <div className="relative self-center">
                  <div className="absolute -inset-2 rounded-full bg-rose-500/30 animate-ping pointer-events-none" />
                  <motion.button
                    whileHover={{ scale: 1.12 }}
                    whileTap={{ scale: 0.92 }}
                    type="button"
                    onClick={() => handlePlayFilm(currentFilm)}
                    aria-label={`Play trailer for ${currentFilm.title}`}
                    className="relative w-14 h-14 rounded-full bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-600 hover:to-amber-600 text-white flex items-center justify-center shadow-xl shadow-rose-500/40 cursor-pointer"
                  >
                    <Play className="w-6 h-6 fill-white ml-0.5" />
                  </motion.button>
                </div>

                {/* Bottom title & metadata */}
                <div className="space-y-1 text-center">
                  <h4 className="text-base sm:text-lg font-black text-white tracking-wider uppercase drop-shadow-md">
                    {currentFilm.title}
                  </h4>
                  {currentFilm.genre && (
                    <p className="text-[11px] text-slate-300 font-medium">
                      {currentFilm.genre} {currentFilm.year ? `• ${currentFilm.year}` : ""}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Left / Right Carousel Controls overlaying card */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onPrev}
            type="button"
            aria-label="Previous film"
            className="absolute left-2.5 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 hover:bg-rose-500 text-white backdrop-blur-md transition-colors cursor-pointer z-30"
          >
            <ChevronLeft className="w-4 h-4" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onNext}
            type="button"
            aria-label="Next film"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 hover:bg-rose-500 text-white backdrop-blur-md transition-colors cursor-pointer z-30"
          >
            <ChevronRight className="w-4 h-4" />
          </motion.button>
        </div>

        {/* Right Side Tilted Film (Clickable to jump next) */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onNext}
          title={`Switch to ${nextFilm.title}`}
          className="hidden sm:block absolute right-4 sm:right-8 bottom-8 rotate-12 hover:rotate-6 opacity-60 hover:opacity-100 transition-all duration-300 z-10 w-36 sm:w-44 aspect-[3/4] rounded-2xl overflow-hidden border border-slate-300 dark:border-rose-500/40 bg-slate-900 shadow-xl hover:shadow-2xl cursor-pointer group"
        >
          <Image
            src={nextFilm.posterUrl}
            alt={nextFilm.title}
            fill
            sizes="180px"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent p-3 flex flex-col justify-end text-left">
            <span className="text-[10px] text-amber-300 font-bold uppercase tracking-wider">
              {t("upNext")}
            </span>
            <p className="text-xs font-bold text-white tracking-wider uppercase truncate">
              {nextFilm.title}
            </p>
          </div>
        </motion.div>

        {/* Bottom Arc Banner Ring */}
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[92%] max-w-xl py-2 px-4 rounded-t-[100px] border-t-2 border-rose-500/80 bg-gradient-to-b from-rose-500/15 via-rose-500/5 to-transparent text-[10px] sm:text-[11px] font-bold tracking-[0.22em] text-rose-700 dark:text-rose-200">
          {t("arcBanner")}
        </div>
      </div>

      {/* Film Carousel Selector Dots & Quick Thumbnails */}
      <div className="flex items-center justify-center gap-2 pt-6 z-20">
        {films.map((film, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={film.id}
              type="button"
              onClick={() => onSelectFilm?.(index)}
              title={film.title}
              className={`transition-all rounded-full cursor-pointer flex items-center justify-center ${
                isActive
                  ? "w-8 h-2.5 bg-rose-500 shadow-md shadow-rose-500/40"
                  : "w-2.5 h-2.5 bg-slate-300 dark:bg-slate-700 hover:bg-rose-400"
              }`}
            />
          );
        })}
      </div>
    </motion.section>
  );
}