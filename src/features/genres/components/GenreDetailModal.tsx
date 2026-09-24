"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Star, Plus, Film as FilmIcon } from "lucide-react";
import { Genre, Film } from "../types";
import { AddFilmModal } from "./AddFilmModal";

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
  const [isAddFilmOpen, setIsAddFilmOpen] = useState(false);

  if (!genre) return null;

  return (
    <>
      <AnimatePresence>
        <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="w-full max-w-3xl max-h-[85vh] flex flex-col rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-2xl overflow-hidden text-slate-900 dark:text-slate-100"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg border ${genre.badgeBg} ${genre.badgeText}`}
                >
                  {genre.icon}
                </div>
                <div>
                  <h2 className="text-xl font-serif font-bold text-slate-900 dark:text-white">
                    {genre.title}
                  </h2>
                  <p className={`text-xs font-semibold ${genre.countColor}`}>
                    {genre.films.length}{" "}
                    {genre.films.length === 1 ? "film" : "films"} available
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsAddFilmOpen(true)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-semibold transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Film</span>
                </button>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Film List / Grid */}
            <div className="flex-1 overflow-y-auto py-6">
              {genre.films.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-slate-500 space-y-3">
                  <FilmIcon className="w-12 h-12 stroke-[1.5]" />
                  <p className="text-sm font-medium">
                    No films added to this genre yet.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {genre.films.map((film) => (
                    <div
                      key={film.id}
                      className="group flex flex-col gap-2 rounded-xl bg-slate-50 dark:bg-slate-950/60 p-2 border border-slate-200 dark:border-slate-800/60 hover:border-amber-300 dark:hover:border-slate-700 transition-all"
                    >
                      <div className="relative aspect-[2/3] w-full rounded-lg overflow-hidden bg-slate-800">
                        <img
                          src={film.posterUrl}
                          alt={film.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" //[cite: 3]
                        />
                        <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-950/80 backdrop-blur-md text-amber-400 font-bold text-[10px]">
                          <Star className="w-3 h-3 fill-amber-400" />
                          <span>{film.rating}</span>
                        </div>
                      </div>
                      <div className="space-y-0.5 px-1">
                        <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate group-hover:text-amber-500 dark:group-hover:text-amber-400">
                          {film.title}
                        </h4>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400">
                          {film.year}
                        </p>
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
    </>
  );
}
