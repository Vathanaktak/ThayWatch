"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { ChevronRight, Star, Sparkles, Film as FilmIcon } from "lucide-react";
import { Genre } from "../types";
import { getTranslatedGenreTitle } from "../translateGenre";
import { INITIAL_MOVIES } from "@/features/movies/data";
import { useTranslations } from "@/i18n/navigation";

interface GenreCardProps {
  genre: Genre;
  onClick: (genre: Genre) => void;
}

export function GenreCard({ genre, onClick }: GenreCardProps) {
  const t = useTranslations("genres");
  const displayTitle = getTranslatedGenreTitle(genre.id, genre.title, t);

  // Use genre.films if available, otherwise match from INITIAL_MOVIES
  const previewFilms = useMemo(() => {
    if (genre.films && genre.films.length > 0) {
      return genre.films.slice(0, 3);
    }
    const matching = INITIAL_MOVIES.filter(
      (m) => m.genre.toLowerCase() === genre.title.toLowerCase(),
    );
    return matching.slice(0, 3).map((m) => ({
      id: m.id,
      title: m.title,
      year: m.year,
      rating: m.rating,
      posterUrl: m.posterUrl,
    }));
  }, [genre]);

  const totalFilms =
    genre.films && genre.films.length > 0
      ? genre.films.length
      : genre.count || previewFilms.length || 0;

  const topFilm = previewFilms[0];

  return (
    <motion.div
      whileHover={{ y: -7 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 350, damping: 24 }}
      onClick={() => onClick(genre)}
      className="group relative cursor-pointer overflow-hidden rounded-3xl bg-white/95 dark:bg-[#0d1017]/95 backdrop-blur-md border border-slate-200/90 dark:border-slate-800/80 p-5 shadow-lg shadow-slate-200/40 dark:shadow-xl dark:shadow-black/50 hover:shadow-2xl hover:shadow-amber-500/20 hover:border-amber-500/50 dark:hover:border-amber-500/40 transition-all duration-300 flex flex-col justify-between min-h-[220px] select-none"
    >
      {/* Dynamic Ambient Glow Behind Card */}
      <div className="absolute -inset-0.5 bg-gradient-to-br from-amber-500/10 via-amber-500/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl" />

      {/* Blurred Poster Backdrop Atmosphere */}
      {topFilm?.posterUrl && (
        <div
          className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-cover bg-center opacity-10 dark:opacity-15 filter blur-2xl group-hover:scale-130 group-hover:opacity-25 dark:group-hover:opacity-30 transition-all duration-700 pointer-events-none"
          style={{ backgroundImage: `url(${topFilm.posterUrl})` }}
        />
      )}

      {/* Top Header: Genre Icon, Title & Stats Badge */}
      <div className="relative z-10 flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`w-12 h-12 rounded-2xl shrink-0 flex items-center justify-center text-2xl border shadow-inner transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-amber-500/20 ${genre.badgeBg} ${genre.badgeText}`}
          >
            {genre.icon}
          </div>
          <div className="min-w-0">
            <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100 group-hover:text-amber-500 dark:group-hover:text-amber-400 transition-colors truncate">
              {displayTitle}
            </h3>
            {topFilm && (
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate max-w-[130px] sm:max-w-[150px] flex items-center gap-1 mt-0.5">
                <Star className="w-3 h-3 text-amber-500 fill-amber-500 shrink-0" />
                <span className="truncate">{topFilm.title}</span>
              </p>
            )}
          </div>
        </div>

        {/* Film Count Pill Badge */}
        <div
          className={`shrink-0 flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold border backdrop-blur-md transition-all duration-300 group-hover:scale-105 ${
            genre.badgeBg
          } ${genre.countColor || genre.badgeText}`}
        >
          <Sparkles className="w-3 h-3 opacity-70 group-hover:rotate-45 transition-transform duration-300" />
          <span>
            {totalFilms} {totalFilms === 1 ? t("filmSingular") : t("filmPlural")}
          </span>
        </div>
      </div>

      {/* Middle: Interactive 3D Poster Stack / Fan Animation */}
      <div className="relative z-10 my-4 flex items-center justify-between">
        {previewFilms.length > 0 ? (
          <div className="relative h-20 w-full flex items-center justify-center py-2">
            <div className="relative flex items-center justify-center w-48">
              {previewFilms.map((film, index) => {
                let positionClasses = "";
                let hoverClasses = "";

                if (index === 0) {
                  positionClasses = "-translate-x-6 z-10 rotate-[-4deg]";
                  hoverClasses =
                    "group-hover:-translate-x-12 group-hover:-rotate-12 group-hover:scale-105 group-hover:shadow-amber-500/20";
                } else if (index === 1) {
                  positionClasses = "z-20 scale-100";
                  hoverClasses =
                    "group-hover:-translate-y-2 group-hover:scale-110 group-hover:z-30 group-hover:ring-2 group-hover:ring-amber-400 dark:group-hover:ring-amber-400 group-hover:shadow-2xl group-hover:shadow-amber-500/30";
                } else if (index === 2) {
                  positionClasses = "translate-x-6 z-10 rotate-[4deg]";
                  hoverClasses =
                    "group-hover:translate-x-12 group-hover:rotate-12 group-hover:scale-105 group-hover:shadow-amber-500/20";
                }

                return (
                  <div
                    key={film.id}
                    className={`absolute h-18 w-13 sm:h-20 sm:w-14 rounded-xl overflow-hidden shadow-md ring-2 ring-white/90 dark:ring-slate-900 bg-slate-800 transition-all duration-300 ease-out transform ${positionClasses} ${hoverClasses}`}
                  >
                    <img
                      src={film.posterUrl}
                      alt={film.title}
                      className="w-full h-full object-cover group-hover:brightness-105 transition-all duration-300"
                    />
                    <div className="absolute bottom-1 right-1 flex items-center gap-0.5 px-1 py-0.2 rounded bg-black/70 backdrop-blur-xs text-[9px] font-bold text-amber-400">
                      ★ {film.rating}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-xs text-slate-400 dark:text-slate-500 py-3">
            <FilmIcon className="w-4 h-4 opacity-50" />
            <span>{t("noFilmsYet")}</span>
          </div>
        )}
      </div>

      {/* Bottom Footer Action with smooth hover button */}
      <div className="relative z-10 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
        <span className="flex items-center gap-1.5 font-medium">
          <span>{t("exploreCollection")}</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800/90 text-slate-600 dark:text-slate-300 group-hover:bg-amber-500/20 group-hover:text-amber-500 transition-colors">
            {totalFilms}
          </span>
        </span>
        <div className="w-7 h-7 rounded-xl bg-slate-100 dark:bg-slate-800/90 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-slate-950 transition-all duration-300 transform group-hover:translate-x-1 group-hover:shadow-md group-hover:shadow-amber-500/30">
          <ChevronRight className="w-4 h-4" />
        </div>
      </div>
    </motion.div>
  );
}
