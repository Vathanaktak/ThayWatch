"use client";

import React, { useMemo } from "react";
import { ChevronRight, Film as FilmIcon } from "lucide-react";
import { Genre } from "../types";
import { getTranslatedGenreTitle } from "../translateGenre";
import { INITIAL_MOVIES } from "@/features/movies/data";
import { useMovieTitle } from "@/features/movies/translateMovie";
import { useTranslations } from "@/i18n/navigation";

interface GenreCardProps {
  genre: Genre;
  onClick: (genre: Genre) => void;
}

export function GenreCard({ genre, onClick }: GenreCardProps) {
  const t = useTranslations("genres");
  const translateMovieTitle = useMovieTitle();
  const displayTitle = getTranslatedGenreTitle(genre.id, genre.title, t);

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

  return (
    <div
      onClick={() => onClick(genre)}
      className="group cursor-pointer rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 hover:border-amber-500/50 p-5 transition-all flex flex-col justify-between gap-4 select-none"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`w-11 h-11 rounded-xl shrink-0 flex items-center justify-center text-xl ${genre.badgeBg} ${genre.badgeText}`}
          >
            {genre.icon}
          </div>
          <div className="min-w-0">
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white group-hover:text-amber-500 transition-colors truncate">
              {displayTitle}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {totalFilms}{" "}
              {totalFilms === 1 ? t("filmSingular") : t("filmPlural")}
            </p>
          </div>
        </div>

        <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-amber-500 group-hover:translate-x-0.5 transition-all shrink-0" />
      </div>

      {/* Clean Upright Poster Strip */}
      {previewFilms.length > 0 ? (
        <div className="grid grid-cols-3 gap-2">
          {previewFilms.map((film) => (
            <div
              key={film.id}
              className="aspect-[2/3] rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-800"
            >
              <img
                src={film.posterUrl}
                alt={translateMovieTitle(film.title)}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="flex items-center justify-center gap-2 text-xs text-slate-400 dark:text-slate-500 py-8 rounded-xl border border-dashed border-slate-200 dark:border-slate-800">
          <FilmIcon className="w-4 h-4 opacity-60" />
          <span>{t("noFilmsYet")}</span>
        </div>
      )}
    </div>
  );
}
