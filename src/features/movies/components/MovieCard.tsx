// import React from "react";
// import { Star, Heart } from "lucide-react";
// import { Movie } from "../types";

// interface MovieCardProps {
//   movie: Movie;
//   isFavorite: boolean;
//   onToggleFavorite: (id: string, e: React.MouseEvent) => void;
//   onSelectMovie: (movie: Movie) => void;
//   isDark: boolean;
// }

// export function MovieCard({
//   movie,
//   isFavorite,
//   onToggleFavorite,
//   onSelectMovie,
//   isDark,
// }: MovieCardProps) {
//   return (
//     <div
//       onClick={() => onSelectMovie(movie)}
//       className={`group relative rounded-2xl overflow-hidden border transition-all duration-300 cursor-pointer ${
//         isDark
//           ? "bg-[#12151f]/80 border-slate-800/80 hover:border-amber-500/50 hover:shadow-[0_0_25px_rgba(245,158,11,0.15)]"
//           : "bg-white border-slate-200 hover:border-amber-500/50 hover:shadow-xl hover:shadow-amber-500/10"
//       }`}
//     >
//       {/* Poster Image Container */}
//       <div className="relative aspect-[2/3] w-full overflow-hidden bg-slate-900">
//         <img
//           src={movie.posterUrl}
//           alt={movie.title}
//           className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
//         />

//         {/* Rating Badge */}
//         <div className="absolute top-3 left-3 flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md border border-white/10 text-amber-400 font-bold text-xs shadow-lg">
//           <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
//           <span>{movie.rating.toFixed(1)}</span>
//         </div>

//         {/* Bookmark/Favorite Button */}
//         <button
//           onClick={(e) => onToggleFavorite(movie.id, e)}
//           className={`absolute top-3 right-3 p-2 rounded-lg backdrop-blur-md transition ${
//             isFavorite
//               ? "bg-amber-500 text-slate-950 shadow-lg"
//               : isDark
//                 ? "bg-slate-950/60 text-slate-300 hover:text-white hover:bg-slate-950/80"
//                 : "bg-white/80 text-slate-700 hover:text-slate-900 hover:bg-white"
//           }`}
//         >
//           <Heart className={`w-4 h-4 ${isFavorite ? "fill-slate-950" : ""}`} />
//         </button>
//       </div>

//       {/* Card Info Details */}
//       <div className="p-4 space-y-1">
//         <h3
//           className={`text-sm font-bold truncate group-hover:text-amber-400 transition-colors ${isDark ? "text-white" : "text-slate-900"}`}
//         >
//           {movie.title}
//         </h3>
//         <div
//           className={`flex items-center justify-between text-xs ${isDark ? "text-slate-400" : "text-slate-600"}`}
//         >
//           <span>{movie.year}</span>
//           <span
//             className={`px-2 py-0.5 rounded border text-[10px] uppercase tracking-wider ${isDark ? "bg-slate-500/10 border-slate-500/20 text-slate-200" : "bg-slate-100 border-slate-200 text-slate-700"}`}
//           >
//             {movie.genre}
//           </span>
//         </div>
//       </div>
//     </div>
//   );
// }

import React from "react";
import { Star, Heart, Play, Info } from "lucide-react";
import { Movie } from "../types";

interface MovieCardProps {
  movie: Movie;
  isFavorite: boolean;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  onSelectMovie: (movie: Movie) => void;
  isDark: boolean;
}

export function MovieCard({
  movie,
  isFavorite,
  onToggleFavorite,
  onSelectMovie,
  isDark,
}: MovieCardProps) {
  return (
    <div
      onClick={() => onSelectMovie(movie)}
      className={`group relative rounded-2xl overflow-hidden border transition-all duration-300 cursor-pointer ${
        isDark
          ? "bg-[#12151f]/80 border-slate-800/80 hover:border-amber-500/50 hover:shadow-[0_0_25px_rgba(245,158,11,0.2)]"
          : "bg-white border-slate-200 hover:border-amber-500/50 hover:shadow-xl hover:shadow-amber-500/10"
      }`}
    >
      {/* Poster Image Container */}
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-slate-900">
        <img
          src={movie.posterUrl}
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Rating Badge */}
        <div className="absolute top-3 left-3 z-10 flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md border border-white/10 text-amber-400 font-bold text-xs shadow-lg">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span>{movie.rating.toFixed(1)}</span>
        </div>

        {/* Favorite Button */}
        <button
          onClick={(e) => onToggleFavorite(movie.id, e)}
          className={`absolute top-3 right-3 z-20 p-2 rounded-lg backdrop-blur-md transition-all duration-200 ${
            isFavorite
              ? "bg-amber-500 text-slate-950 shadow-lg scale-105"
              : isDark
              ? "bg-slate-950/60 text-slate-300 hover:text-white hover:bg-slate-950/80"
              : "bg-white/80 text-slate-700 hover:text-slate-900 hover:bg-white"
          }`}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? "fill-slate-950" : ""}`} />
        </button>

        {/* Hover Overlay with Action Buttons */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 z-10">
          <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 flex items-center gap-2">
            {/* Watch Now Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onSelectMovie(movie);
              }}
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20 transition-all hover:scale-102"
            >
              <Play className="w-3.5 h-3.5 fill-slate-950" />
              <span>Watch</span>
            </button>

            {/* Info / Details Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onSelectMovie(movie);
              }}
              className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/20 transition-all hover:scale-105"
              title="More Details"
            >
              <Info className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Card Info Details */}
      <div className="p-4 space-y-1">
        <h3
          className={`text-sm font-bold truncate group-hover:text-amber-400 transition-colors ${
            isDark ? "text-white" : "text-slate-900"
          }`}
        >
          {movie.title}
        </h3>
        <div
          className={`flex items-center justify-between text-xs ${
            isDark ? "text-slate-400" : "text-slate-600"
          }`}
        >
          <span>{movie.year}</span>
          <span
            className={`px-2 py-0.5 rounded border text-[10px] uppercase tracking-wider ${
              isDark
                ? "bg-slate-500/10 border-slate-500/20 text-slate-200"
                : "bg-slate-100 border-slate-200 text-slate-700"
            }`}
          >
            {movie.genre}
          </span>
        </div>
      </div>
    </div>
  );
}