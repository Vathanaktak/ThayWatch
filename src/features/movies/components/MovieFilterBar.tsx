import React from "react";
import { Search, X, RotateCcw } from "lucide-react";
import { useTranslations } from "@/i18n/navigation";

interface MovieFilterBarProps {
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  selectedGenre: string;
  setSelectedGenre: (val: string) => void;
  selectedYear: string;
  setSelectedYear: (val: string) => void;
  selectedLang: string;
  setSelectedLang: (val: string) => void;
  minRating: number;
  setMinRating: (val: number) => void;
  sortBy: string;
  setSortBy: (val: string) => void;
  isDark: boolean;
}

export function MovieFilterBar({
  searchQuery,
  setSearchQuery,
  selectedGenre,
  setSelectedGenre,
  selectedYear,
  setSelectedYear,
  selectedLang,
  setSelectedLang,
  sortBy,
  setSortBy,
}: MovieFilterBarProps) {
  const t = useTranslations("movies");

  const hasActiveFilter =
    searchQuery.trim() !== "" ||
    selectedGenre !== "All Genres" ||
    selectedYear !== "All Years" ||
    selectedLang !== "All Languages";

  const handleReset = () => {
    setSearchQuery("");
    setSelectedGenre("All Genres");
    setSelectedYear("All Years");
    setSelectedLang("All Languages");
    setSortBy("Highest Rated");
  };

  const selectClass =
    "w-full py-2.5 px-3 text-xs sm:text-sm rounded-xl border bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:border-amber-500 transition cursor-pointer";

  return (
    <div className="p-3.5 rounded-2xl border bg-white dark:bg-slate-900/70 border-slate-200 dark:border-slate-800 mb-6 space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5">
        {/* Search Input */}
        <div className="relative lg:col-span-2">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t("searchPlaceholder")}
            className="w-full pl-10 pr-8 py-2.5 text-xs sm:text-sm rounded-xl border bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-amber-500 transition"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Genre */}
        <select
          value={selectedGenre}
          onChange={(e) => setSelectedGenre(e.target.value)}
          className={selectClass}
        >
          <option value="All Genres">{t("allGenres")}</option>
          <option value="Horror">Horror</option>
          <option value="Action">Action</option>
          <option value="Drama">Drama</option>
          <option value="Romance">Romance</option>
          <option value="Adventure">Adventure</option>
          <option value="Comedy">Comedy</option>
          <option value="Thriller">Thriller</option>
          <option value="Fantasy">Fantasy</option>
        </select>

        {/* Year */}
        <select
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
          className={selectClass}
        >
          <option value="All Years">{t("allYears")}</option>
          <option value="2026">2026</option>
          <option value="2025">2025</option>
          <option value="2024">2024</option>
          <option value="2023">2023</option>
          <option value="2021">2021</option>
          <option value="2005">2005</option>
          <option value="2003">2003</option>
        </select>

        {/* Language */}
        <select
          value={selectedLang}
          onChange={(e) => setSelectedLang(e.target.value)}
          className={selectClass}
        >
          <option value="All Languages">{t("allLanguages")}</option>
          <option value="Khmer">Khmer</option>
          <option value="English">English</option>
        </select>

        {/* Sort By */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className={selectClass}
        >
          <option value="Highest Rated">{t("highestRated")}</option>
          <option value="Release Year (Newest)">{t("newest")}</option>
          <option value="Release Year (Oldest)">{t("oldest")}</option>
          <option value="Title (A-Z)">{t("titleAZ")}</option>
        </select>
      </div>

      {hasActiveFilter && (
        <div className="flex justify-end pt-1">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400 hover:text-amber-500 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset filters</span>
          </button>
        </div>
      )}
    </div>
  );
}
