"use client";

import { Play, Bookmark, Heart, Star } from "lucide-react";
import { motion } from "framer-motion";
import { MovieDetail } from "../types";

interface MovieDetailHeroProps {
  movie: MovieDetail;
  isWatchlisted: boolean;
  isLiked: boolean;
  onToggleWatchlist: () => void;
  onToggleLike: () => void;
}

export function MovieDetailHero({
  movie,
  isWatchlisted,
  isLiked,
  onToggleWatchlist,
  onToggleLike,
}: MovieDetailHeroProps) {
  return (
    <div className="relative w-full rounded-3xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-800/80 shadow-2xl transition-colors duration-300">
      {/* Blurred Backdrop Image with Dark/Light Gradients */}
      <div
        className="absolute inset-0 bg-cover bg-center filter brightness-50 dark:brightness-40 blur-xs scale-105"
        style={{ backgroundImage: `url(${movie.backdropUrl || movie.posterUrl})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent" />

      {/* Hero Content */}
      <div className="relative z-10 p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center gap-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="w-44 h-64 rounded-2xl overflow-hidden shadow-2xl shrink-0 border border-white/10"
        >
          <img
            src={movie.posterUrl}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
        </motion.div>

        <div className="flex-1 space-y-4 text-white">
          <div className="flex flex-wrap gap-2">
            {movie.genres.map((genre) => (
              <span
                key={genre}
                className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs font-semibold uppercase tracking-wider"
              >
                {genre}
              </span>
            ))}
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight text-white">
            {movie.title}
          </h1>

          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-medium text-slate-300">
            <span className="flex items-center gap-1.5 text-amber-400 font-bold bg-amber-400/10 px-2.5 py-0.5 rounded-lg border border-amber-400/20">
              <Star className="w-4 h-4 fill-amber-400" />
              {movie.rating}
            </span>
            <span>•</span>
            <span>{movie.year}</span>
            <span>•</span>
            <span>{movie.duration}</span>
            <span>•</span>
            <span>{movie.language}</span>
            <span>•</span>
            <span>Dir. {movie.director}</span>
          </div>

          <p className="text-sm text-slate-300 max-w-3xl leading-relaxed font-light">
            {movie.synopsis}
          </p>

          <div className="flex items-center gap-3 pt-2">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition-colors shadow-lg shadow-amber-500/20 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-slate-950" /> Watch Trailer
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onToggleWatchlist}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer backdrop-blur-md ${
                isWatchlisted
                  ? "bg-amber-500/20 border-amber-500 text-amber-400"
                  : "bg-slate-800/80 hover:bg-slate-700/80 text-white border-slate-700/60"
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isWatchlisted ? "fill-amber-400" : ""}`} />
              {isWatchlisted ? "In Watchlist" : "Add to Watchlist"}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onToggleLike}
              className={`p-3 rounded-xl border backdrop-blur-md transition-colors cursor-pointer ${
                isLiked
                  ? "bg-rose-500/20 border-rose-500 text-rose-500"
                  : "bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 border-slate-700/60"
              }`}
              aria-label="Favorite movie"
            >
              <Heart className={`w-4 h-4 ${isLiked ? "fill-rose-500" : ""}`} />
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}