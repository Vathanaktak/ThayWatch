import { Star } from "lucide-react";
import { Movie } from "@/features/home/type";

interface MovieCardProps {
  movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  return (
    <div className="group flex-none w-36 sm:w-44 flex flex-col gap-2 cursor-pointer">
      <div className="relative aspect-[2/3] w-full rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 shadow-md transition-transform duration-300 group-hover:scale-[1.03]">
        <img
          src={movie.posterUrl}
          alt={movie.title}
          className="w-full h-full object-cover"
        />

        {/* Rating Badge */}
        <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-950/70 backdrop-blur-md text-amber-400 font-bold text-[11px]">
          <Star className="w-3 h-3 fill-amber-400" />
          <span>{movie.rating}</span>
        </div>
      </div>

      <div className="space-y-0.5">
        <h3 className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100 truncate group-hover:text-amber-500 dark:group-hover:text-amber-400 transition-colors">
          {movie.title}
        </h3>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          {movie.year}
        </p>
      </div>
    </div>
  );
}
