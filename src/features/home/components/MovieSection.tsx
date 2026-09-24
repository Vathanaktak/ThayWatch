import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Movie } from "@/features/home/type";

interface SectionProps {
  title: string;
  movies: Movie[];
  showSoonBadge?: boolean;
}

export function MovieSection({
  title,
  movies,
  showSoonBadge = false,
}: SectionProps) {
  return (
    <section className="space-y-4">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-1 h-5 bg-amber-500 rounded-full" />
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-wide">
            {title}
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <button className="text-xs font-semibold text-amber-500 hover:text-amber-400 transition-colors">
            View All →
          </button>
          <div className="flex items-center gap-1">
            <button className="p-1.5 rounded-full bg-slate-200/50 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="p-1.5 rounded-full bg-slate-200/50 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Grid / Horizontal Layout */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-4 overflow-x-auto pb-2">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="group flex flex-col gap-2 cursor-pointer"
          >
            <div className="relative aspect-[2/3] w-full rounded-xl overflow-hidden bg-slate-800 shadow-md transition-transform duration-300 group-hover:scale-[1.03]">
              <img
                src={movie.posterUrl}
                alt={movie.title}
                className="w-full h-full object-cover"
              />

              {/* Status Badge */}
              {showSoonBadge ? (
                <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-indigo-600/80 backdrop-blur-md text-white font-medium text-[10px]">
                  Soon
                </div>
              ) : (
                movie.rating && (
                  <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-950/70 backdrop-blur-md text-amber-400 font-bold text-[11px]">
                    <Star className="w-3 h-3 fill-amber-400" />
                    <span>{movie.rating}</span>
                  </div>
                )
              )}

              {/* Dark Overlay with Title */}
              <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end">
                <h3 className="text-xs font-semibold text-white truncate">
                  {movie.title}
                </h3>
                <p className="text-[10px] text-slate-400">{movie.year}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
