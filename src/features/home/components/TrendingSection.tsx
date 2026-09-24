import { ChevronLeft, ChevronRight } from "lucide-react";
import { Movie } from "@/features/home/type";
import { MovieCard } from "./MovieCard";

interface TrendingSectionProps {
  movies: Movie[];
}

export function TrendingSection({ movies }: TrendingSectionProps) {
  return (
    <section className="space-y-4">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-1 h-5 bg-amber-500 rounded-full" />
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-wide">
            Trending Now
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <button className="text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
            View All →
          </button>
          <div className="flex items-center gap-1">
            <button className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Carousel */}
      <div className="flex items-center gap-4 overflow-x-auto pb-4 scrollbar-none">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}
