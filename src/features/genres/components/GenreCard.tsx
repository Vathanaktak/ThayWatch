"use client";

import { motion } from "framer-motion";
import { Genre } from "../types";

interface GenreCardProps {
  genre: Genre;
  onClick: (genre: Genre) => void;
}

export function GenreCard({ genre, onClick }: GenreCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onClick(genre)}
      className="group relative cursor-pointer overflow-hidden rounded-2xl bg-white/90 dark:bg-[#0d1017]/80 border border-slate-200 dark:border-slate-800/80 p-5 backdrop-blur-md shadow-lg shadow-slate-200/60 dark:shadow-xl dark:shadow-black/30 transition-all duration-300 hover:border-amber-300 dark:hover:border-slate-700 hover:shadow-xl hover:shadow-amber-100 dark:hover:shadow-black/50"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

      <div className="relative z-10 flex flex-col gap-3">
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg border shadow-inner ${genre.badgeBg} ${genre.badgeText}`}
        >
          {genre.icon}
        </div>

        <div className="space-y-1">
          <h3 className="text-lg font-serif font-semibold text-slate-900 dark:text-slate-100 group-hover:text-amber-600 dark:group-hover:text-white transition-colors">
            {genre.title}
          </h3>
          <p className={`text-xs font-semibold ${genre.countColor}`}>
            {genre.count} {genre.count === 1 ? "film" : "films"}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
