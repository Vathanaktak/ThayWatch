import React from "react";
import { Search, X } from "lucide-react";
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
  minRating,
  setMinRating,
  sortBy,
  setSortBy,
  isDark,
}: MovieFilterBarProps) {
  const t = useTranslations("movies");
  const filterBarBg = isDark
    ? "bg-[#11131c]/90 border-slate-800/80"
    : "bg-white/90 border-slate-200 shadow-sm";

  return (
    <div
      className={`p-4 rounded-2xl border mb-8 ${filterBarBg} shadow-xl backdrop-blur-sm`}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
        {/* Search Input Box */}
        <div className="relative lg:col-span-2">
          <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t("searchPlaceholder")}
            className={`w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition ${
              isDark
                ? "bg-slate-900/90 border-slate-800 text-slate-100 placeholder-slate-500"
                : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400"
            }`}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className={`absolute right-3 top-3 ${isDark ? "text-slate-400 hover:text-slate-200" : "text-slate-500 hover:text-slate-700"}`}
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Genre Filter Dropdown */}
        <div>
          <select
            value={selectedGenre}
            onChange={(e) => setSelectedGenre(e.target.value)}
            className={`w-full py-2.5 px-3 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition cursor-pointer ${
              isDark
                ? "bg-slate-900/90 border-slate-800 text-slate-200"
                : "bg-slate-50 border-slate-200 text-slate-800"
            }`}
          >
            <option value="All Genres">{t("allGenres")}</option>
            <option value="Sci-Fi">Sci-Fi</option>
            <option value="Action">Action</option>
            <option value="Drama">Drama</option>
            <option value="Thriller">Thriller</option>
            <option value="Fantasy">Fantasy</option>
            <option value="Mystery">Mystery</option>
          </select>
        </div>

        {/* Year Filter Dropdown */}
        <div>
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className={`w-full py-2.5 px-3 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition cursor-pointer ${
              isDark
                ? "bg-slate-900/90 border-slate-800 text-slate-200"
                : "bg-slate-50 border-slate-200 text-slate-800"
            }`}
          >
            <option value="All Years">{t("allYears")}</option>
            <option value="2024">2024</option>
            <option value="2023">2023</option>
            <option value="2022">2022</option>
            <option value="2021">2021</option>
          </select>
        </div>

        {/* Language Filter Dropdown */}
        <div>
          <select
            value={selectedLang}
            onChange={(e) => setSelectedLang(e.target.value)}
            className={`w-full py-2.5 px-3 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition cursor-pointer ${
              isDark
                ? "bg-slate-900/90 border-slate-800 text-slate-200"
                : "bg-slate-50 border-slate-200 text-slate-800"
            }`}
          >
            <option value="All Languages">{t("allLanguages")}</option>
            <option value="English">English</option>
            <option value="French">French</option>
            <option value="Spanish">Spanish</option>
            <option value="German">German</option>
            <option value="Japanese">Japanese</option>
          </select>
        </div>

        {/* Sort By Dropdown */}
        <div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className={`w-full py-2.5 px-3 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition cursor-pointer ${
              isDark
                ? "bg-slate-900/90 border-slate-800 text-slate-200"
                : "bg-slate-50 border-slate-200 text-slate-800"
            }`}
          >
            <option value="Highest Rated">{t("highestRated")}</option>
            <option value="Release Year (Newest)">{t("newest")}</option>
            <option value="Release Year (Oldest)">{t("oldest")}</option>
            <option value="Title (A-Z)">{t("titleAZ")}</option>
          </select>
        </div>
      </div>
    </div>
  );
}
