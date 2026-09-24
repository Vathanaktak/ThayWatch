"use client";

interface WatchlistHeaderProps {
  count: number;
}

export function WatchlistHeader({ count }: WatchlistHeaderProps) {
  return (
    <div className="mb-8">
      <h1 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 dark:text-white tracking-tight">
        My Watchlist
      </h1>
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
        {count} {count === 1 ? "film" : "films"} saved
      </p>
    </div>
  );
}