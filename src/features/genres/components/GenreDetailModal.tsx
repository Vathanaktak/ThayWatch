"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Star, Plus, Film as FilmIcon, Play, Calendar } from "lucide-react";
import { Genre, Film } from "../types";
import { getTranslatedGenreTitle } from "../translateGenre";
import { AddFilmModal } from "./AddFilmModal";
import { WatchModal } from "@/features/home/components/WatchModal";
import { Movie } from "@/features/home/type";
import { useMovieTitle } from "@/features/movies/translateMovie";
import { useTranslations } from "@/i18n/navigation";

interface GenreDetailModalProps {
  genre: Genre | null;
  onClose: () => void;
  onAddFilmToGenre: (genreId: string, film: Film) => void;
}

export function GenreDetailModal({
  genre,
  onClose,
  onAddFilmToGenre,
}: GenreDetailModalProps) {
  const t = useTranslations("genres");
  const translateMovieTitle = useMovieTitle();
  const [isAddFilmOpen, setIsAddFilmOpen] = useState(false);
  const [watchingMovie, setWatchingMovie] = useState<Movie | null>(null);

  if (!genre) return null;

  const displayTitle = getTranslatedGenreTitle(genre.id, genre.title, t);

  const handleWatchFilm = (film: Film) => {
    setWatchingMovie({
      id: film.id,
      title: film.title,
      year: film.year,
      rating: film.rating,
      genres: [displayTitle],
      posterUrl: film.posterUrl,
    });
  };

  return (
    <>
      <AnimatePresence>
        <div className="fixed inset-0 z-40 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="w-full max-w-4xl max-h-[88vh] flex flex-col rounded-3xl bg-white dark:bg-[#0c0e15] border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-2xl overflow-hidden text-slate-900 dark:text-slate-100"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-5 border-b border-slate-200 dark:border-slate-800/80">
              <div className="flex items-center gap-3.5">
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl border shadow-inner ${genre.badgeBg} ${genre.badgeText}`}
                >
                  {genre.icon}
                </div>
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                    {displayTitle}
                  </h2>
                  <p
                    className={`text-xs font-semibold ${genre.countColor || "text-amber-500"} mt-0.5`}
                  >
                    {genre.films.length === 1
                      ? t("filmsAvailableSingular", {
                          count: genre.films.length,
                        })
                      : t("filmsAvailablePlural", {
                          count: genre.films.length,
                        })}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => setIsAddFilmOpen(true)}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-all shadow-md shadow-amber-500/20 active:scale-95"
                >
                  <Plus className="w-4 h-4" />
                  <span>{t("addFilm")}</span>
                </button>
                <button
                  onClick={onClose}
                  className="p-2 rounded-xl text-slate-400 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Film List / Grid */}
            <div className="flex-1 overflow-y-auto py-6 pr-1 custom-scrollbar">
              {genre.films.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-slate-400 dark:text-slate-500 space-y-3">
                  <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                    <FilmIcon className="w-7 h-7 stroke-[1.5] text-slate-400" />
                  </div>
                  <p className="text-sm font-medium">{t("noFilmsInGenre")}</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3 gap-5">
                  {genre.films.map((film) => (
                    <div
                      key={film.id}
                      className="group relative flex flex-col rounded-2xl bg-slate-50/80 dark:bg-slate-900/60 p-3 border border-slate-200/90 dark:border-slate-800/80 hover:border-amber-500/40 dark:hover:border-amber-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/10"
                    >
                      {/* Film Poster with Hover Overlay & Watch Button */}
                      <div className="relative aspect-[2/3] w-full rounded-xl overflow-hidden bg-slate-800 shadow-md">
                        <img
                          src={film.posterUrl}
                          alt={translateMovieTitle(film.title)}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />

                        {/* Top Rating Badge */}
                        <div className="absolute top-2.5 left-2.5 flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-950/85 backdrop-blur-md text-amber-400 font-bold text-xs shadow-md">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          <span>{film.rating}</span>
                        </div>

                        {/* Year Badge */}
                        <div className="absolute top-2.5 right-2.5 flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-950/85 backdrop-blur-md text-slate-300 text-[10px] font-semibold">
                          <Calendar className="w-3 h-3 text-slate-400" />
                          <span>{film.year}</span>
                        </div>

                        {/* Hover Overlay with Watch Button */}
                        <div className="absolute inset-0 bg-slate-950/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-3 gap-2 backdrop-blur-xs">
                          <button
                            onClick={() => handleWatchFilm(film)}
                            className="w-12 h-12 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 flex items-center justify-center shadow-lg shadow-amber-500/40 transform scale-75 group-hover:scale-100 transition-all duration-300 hover:scale-110 active:scale-95"
                            title={t("watchFilm")}
                          >
                            <Play className="w-6 h-6 fill-slate-950 translate-x-0.5" />
                          </button>
                          <span className="text-xs font-bold text-white tracking-wide">
                            {t("watchMovie")}
                          </span>
                        </div>
                      </div>

                      {/* Film Details */}
                      <div className="mt-3 px-1 flex items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate group-hover:text-amber-500 dark:group-hover:text-amber-400 transition-colors">
                            {translateMovieTitle(film.title)}
                          </h4>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                            {film.year} • {displayTitle}
                          </p>
                        </div>
                        <button
                          onClick={() => handleWatchFilm(film)}
                          className="p-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500 text-amber-500 hover:text-slate-950 transition-colors shrink-0"
                          title={t("watchNow")}
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </AnimatePresence>

      {/* Add Film Form Modal */}
      <AddFilmModal
        isOpen={isAddFilmOpen}
        onClose={() => setIsAddFilmOpen(false)}
        onAddFilm={(filmData) => onAddFilmToGenre(genre.id, filmData)}
      />

      {/* Watch Modal */}
      <WatchModal
        movie={watchingMovie}
        isOpen={!!watchingMovie}
        onClose={() => setWatchingMovie(null)}
      />
    </>
  );
}
