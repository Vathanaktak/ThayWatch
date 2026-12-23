"use client";

import Link from "next/link";
import { Bookmark, ArrowRight } from "lucide-react";
import { useTranslations } from "@/i18n/navigation";

interface EmptyWatchlistProps {
  onBrowseMovies?: () => void;
}

export function EmptyWatchlist({ onBrowseMovies }: EmptyWatchlistProps) {
  const t = useTranslations("watchlist");

  return (
    <div className="flex flex-col items-center justify-center min-h-[45vh] text-center px-4 py-14 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/30">
      <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 mb-4">
        <Bookmark className="w-6 h-6" />
      </div>

      <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-1.5">
        {t("emptyTitle")}
      </h2>

      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-sm mb-6 leading-relaxed">
        {t("emptySubtitle")}
      </p>

      <Link
        href="/movies"
        onClick={onBrowseMovies}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm transition-colors"
      >
        <span>{t("browseMovies")}</span>
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}
