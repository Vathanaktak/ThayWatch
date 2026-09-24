import { Play, Bookmark, Heart, Star } from "lucide-react";
import { Movie } from "@/features/home/type";

interface HeroBannerProps {
  movie: Movie;
}

export function HeroBanner({ movie }: HeroBannerProps) {
  return (
    <div className="relative w-full rounded-2xl overflow-hidden bg-slate-900 text-white min-h-[420px] md:min-h-[480px] flex items-end p-6 sm:p-10 border border-slate-200/10 dark:border-slate-800">
      {/* Background Image Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center filter brightness-50 contrast-125"
        style={{ backgroundImage: `url(${movie.backdropUrl})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col md:flex-row items-center md:items-end gap-6 w-full">
        {/* Poster Thumbnail */}
        <div className="hidden sm:block w-36 h-52 md:w-44 md:h-64 rounded-xl overflow-hidden shadow-2xl shrink-0 border border-white/10">
          <img
            src={movie.posterUrl}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Movie Info */}
        <div className="flex-1 space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-300">
            {movie.genres?.map((genre) => (
              <span
                key={genre}
                className="px-2.5 py-1 rounded-full bg-slate-800/80 border border-slate-700/60 backdrop-blur-sm"
              >
                {genre}
              </span>
            ))}
            <span>{movie.year}</span>
            <span>•</span>
            <span>{movie.duration}</span>
            <div className="flex items-center gap-1 text-amber-400 font-semibold ml-1">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span>{movie.rating}</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight text-white">
            {movie.title}
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl line-clamp-3 leading-relaxed">
            {movie.synopsis}
          </p>

          {/* Action Controls */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors shadow-lg">
              <Play className="w-4 h-4 fill-slate-950" />
              Watch Trailer
            </button>
            <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-800/80 hover:bg-slate-700/80 text-white font-medium text-xs border border-slate-700/60 transition-colors backdrop-blur-sm">
              <Bookmark className="w-4 h-4" />
              Add to Watchlist
            </button>
            <button className="p-2.5 rounded-lg bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 hover:text-red-400 border border-slate-700/60 transition-colors backdrop-blur-sm">
              <Heart className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Pagination Dots */}
      <div className="absolute bottom-4 right-6 z-10 flex items-center gap-1.5">
        <span className="w-4 h-1.5 rounded-full bg-amber-500" />
        <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />
        <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />
        <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />
      </div>
    </div>
  );
}
