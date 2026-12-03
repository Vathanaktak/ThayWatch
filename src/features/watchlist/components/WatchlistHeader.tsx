"use client";

import Link from "next/link";
import { Bookmark, Clock, Film, ArrowRight } from "lucide-react";
import { useTranslations } from "@/i18n/navigation";

interface WatchlistHeaderProps {
  count: number;
}

export function WatchlistHeader({ count }: WatchlistHeaderProps) {
  const t = useTranslations("watchlist");
  const estimatedHours = count * 2;

  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-6 border-b border-slate-200 dark:border-slate-800/60 gap-4">
      <div>
        <div className="flex items-center gap-2 text-amber-500 font-bold text-xs uppercase tracking-wider mb-1">
          <Bookmark className="w-3.5 h-3.5 fill-amber-500" />
          <span>{t("personalQueue")}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 dark:text-white tracking-tight">
          {t("title")}
        </h1>

        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          {t("subtitle")}
        </p>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs shadow-sm">
          <Film className="w-4 h-4 text-amber-500" />
          <span className="text-slate-500 dark:text-slate-400">
            {t("total")}
          </span>
          <span className="font-bold text-slate-900 dark:text-white">
            {count} {count === 1 ? t("film") : t("films")}
          </span>
        </div>

        {count > 0 && (
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs shadow-sm">
            <Clock className="w-4 h-4 text-amber-500" />
            <span className="text-slate-500 dark:text-slate-400">
              {t("estWatchTime")}
            </span>
            <span className="font-bold text-slate-900 dark:text-white">
              ~{estimatedHours}h
            </span>
          </div>
        )}

        <Link
          href="/movies"
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors shadow-sm cursor-pointer"
        >
          <span>{t("discoverMore")}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
