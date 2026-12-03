"use client";

import { Search, Filter } from "lucide-react";
import { useTranslations } from "@/i18n/navigation";

interface GenreFilterBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  filterMode: "all" | "has-films" | "empty";
  onFilterModeChange: (mode: "all" | "has-films" | "empty") => void;
}

export function GenreFilterBar({
  searchQuery,
  onSearchChange,
  filterMode,
  onFilterModeChange,
}: GenreFilterBarProps) {
  const t = useTranslations("genres");

  const getModeLabel = (mode: "all" | "has-films" | "empty") => {
    if (mode === "has-films") return t("withFilms");
    if (mode === "empty") return t("empty");
    return t("all");
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/80 dark:bg-slate-900/40 p-3 rounded-2xl border border-slate-200 dark:border-slate-800/80 backdrop-blur-sm mb-6 shadow-sm dark:shadow-none">
      {/* Search Input */}
      <div className="relative w-full sm:w-72">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={t("searchPlaceholder")}
          className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500/80 transition-colors"
        />
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1 w-full sm:w-auto overflow-x-auto">
        <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mr-2">
          <Filter className="w-3.5 h-3.5" />
          <span>{t("show")}</span>
        </div>

        {(["all", "has-films", "empty"] as const).map((mode) => (
          <button
            key={mode}
            onClick={() => onFilterModeChange(mode)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all ${
              filterMode === mode
                ? "bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30"
                : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/50"
            }`}
          >
            {getModeLabel(mode)}
          </button>
        ))}
      </div>
    </div>
  );
}
