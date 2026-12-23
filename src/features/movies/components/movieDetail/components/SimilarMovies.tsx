"use client";

import { Star } from "lucide-react";
import { motion } from "framer-motion";
import { useMovieTitle } from "@/features/movies/translateMovie";

interface SimilarMovie {
  id: string;
  title: string;
  year: number;
  rating: number;
  posterUrl: string;
}

export function SimilarMovies({ movies }: { movies: SimilarMovie[] }) {
  const translateTitle = useMovieTitle();

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
        <span className="w-1.5 h-5 bg-amber-500 rounded-full" /> Similar Movies
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
        {movies.map((movie, index) => (
          <motion.div
            key={movie.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05, duration: 0.3 }}
            className="group relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800/80 bg-slate-900 cursor-pointer shadow-md"
          >
            <div className="aspect-[2/3] w-full overflow-hidden">
              <img
                src={movie.posterUrl}
                alt={translateTitle(movie.title)}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-0.5 rounded-lg bg-slate-950/80 text-amber-400 text-[11px] font-bold backdrop-blur-md">
                <Star className="w-3 h-3 fill-amber-400" />
                {movie.rating}
              </div>
            </div>

            <div className="p-3 bg-white dark:bg-[#12151f]">
              <h3 className="text-xs font-bold text-slate-900 dark:text-white truncate group-hover:text-amber-500 transition-colors">
                {translateTitle(movie.title)}
              </h3>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                {movie.year}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}