"use client";

import { motion } from "framer-motion";

interface EmptyWatchlistProps {
  onBrowseMovies?: () => void;
}

export function EmptyWatchlist({ onBrowseMovies }: EmptyWatchlistProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col items-center justify-center min-h-[50vh] text-center px-4 py-16"
    >
      {/* Icon/Illustration Container */}
      <div className="relative mb-6">
        <div className="w-20 h-24 bg-[#eae6df] dark:bg-[#e3ded5] rounded-xl shadow-lg border border-slate-300 dark:border-slate-700/50 flex flex-col items-center justify-center relative rotate-[-6deg]">
          {/* Tag Hole */}
          <div className="w-3 h-3 rounded-full bg-slate-900 dark:bg-slate-950 mb-2 border border-slate-300 dark:border-slate-700" />
          {/* Stamped Star */}
          <div className="w-8 h-8 opacity-20 text-slate-900 flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          </div>
          {/* Pushpins */}
          <div className="absolute -top-2 left-3 w-3 h-3 bg-rose-500 rounded-full shadow-md" />
          <div className="absolute -top-2 right-3 w-3 h-3 bg-rose-500 rounded-full shadow-md" />
        </div>
      </div>

      <h2 className="text-2xl font-serif font-bold text-slate-900 dark:text-white mb-2">
        Your watchlist is empty
      </h2>

      <p className="text-sm text-slate-600 dark:text-slate-400 max-w-sm mb-8 leading-relaxed">
        Save movies you want to watch later by clicking the bookmark icon.
      </p>

      <button
        onClick={onBrowseMovies}
        className="px-6 py-2.5 rounded-xl bg-[#f0a828] hover:bg-[#e09818] active:scale-95 text-slate-950 font-bold text-sm transition-all shadow-md hover:shadow-lg hover:shadow-amber-500/20"
      >
        Browse Movies
      </button>
    </motion.div>
  );
}