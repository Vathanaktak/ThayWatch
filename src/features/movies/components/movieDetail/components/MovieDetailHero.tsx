"use client";

import { useState } from "react";
import { Play, Bookmark, Heart, Star } from "lucide-react";
import { MovieDetail } from "../types";
import { useMovieTitle } from "@/features/movies/translateMovie";
import { WatchModal } from "@/features/home/components/WatchModal";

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
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);
  const translateTitle = useMovieTitle();
  const displayTitle = translateTitle(movie.title);

  return (
    <>
      <div className="relative w-full rounded-3xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-800">
        <div
          className="absolute inset-0 bg-cover bg-center brightness-45 blur-xs scale-105"
          style={{
            backgroundImage: `url(${movie.backdropUrl || movie.posterUrl})`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/75 to-slate-950/30" />

        <div className="relative z-10 p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center gap-7">
          <div className="w-40 h-60 sm:w-44 sm:h-64 rounded-2xl overflow-hidden shadow-xl shrink-0 border border-white/15">
            <img
              src={movie.posterUrl}
              alt={displayTitle}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex-1 space-y-3.5 text-white">
            <div className="flex flex-wrap gap-2">
              {movie.genres.map((genre) => (
                <span
                  key={genre}
                  className="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-semibold"
                >
                  {genre}
                </span>
              ))}
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
              {displayTitle}
            </h1>

            <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm text-slate-300">
              <span className="inline-flex items-center gap-1 text-amber-400 font-bold bg-amber-400/15 px-2.5 py-0.5 rounded-md">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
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

            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              {movie.synopsis}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setIsTrailerOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm transition-colors cursor-pointer"
              >
                <Play className="w-4 h-4 fill-slate-950" /> Watch Trailer
              </button>

              <button
                type="button"
                onClick={onToggleWatchlist}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                  isWatchlisted
                    ? "bg-amber-500/20 border-amber-500 text-amber-300"
                    : "bg-white/10 hover:bg-white/15 text-white border-white/15"
                }`}
              >
                <Bookmark
                  className={`w-4 h-4 ${isWatchlisted ? "fill-amber-300" : ""}`}
                />
                {isWatchlisted ? "In Watchlist" : "Add to Watchlist"}
              </button>

              <button
                type="button"
                onClick={onToggleLike}
                className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${
                  isLiked
                    ? "bg-rose-500/20 border-rose-500 text-rose-400"
                    : "bg-white/10 hover:bg-white/15 text-slate-200 border-white/15"
                }`}
                aria-label="Favorite movie"
              >
                <Heart
                  className={`w-4 h-4 ${isLiked ? "fill-rose-400" : ""}`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      <WatchModal
        movie={{
          id: movie.id,
          title: movie.title,
          year: movie.year,
          rating: movie.rating,
          genres: movie.genres,
          duration: movie.duration,
          posterUrl: movie.posterUrl,
          backdropUrl: movie.backdropUrl,
          synopsis: movie.synopsis,
        }}
        isOpen={isTrailerOpen}
        onClose={() => setIsTrailerOpen(false)}
      />
    </>
  );
}
