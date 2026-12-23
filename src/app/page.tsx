"use client";

import { useRouter } from "next/navigation";
import { SlidersHorizontal, X, Search } from "lucide-react";
import { HeroSection } from "@/features/dashboard/landing/components/HeroSection";
import { ActorListSection } from "@/features/dashboard/landing/components/ActorListSection";
import { SelectedFilmsArc } from "@/features/dashboard/landing/components/SelectedFilmsArc";
import { SearchFilterModal } from "@/features/dashboard/landing/components/SearchFilterModal";
import { EpisodeListSection } from "@/features/dashboard/landing/components/EpisodeListSection";
import { useShowData } from "@/features/dashboard/landing/useDataDetail";
import { WatchModal } from "@/features/home/components/WatchModal";
import { getStoredUser } from "@/features/auth/hooks/useLogin";
import { useTranslations } from "@/i18n/navigation";
import { FilmCarouselItem } from "@/features/dashboard/landing/types";

export default function LandingPage() {
  const {
    show,
    activeFilmIndex,
    isFilterModalOpen,
    searchKeywords,
    selectedGenre,
    sortBy,
    filteredFilms,
    isTrailerModalOpen,
    trailerMovie,
    setIsFilterModalOpen,
    handlePrevFilm,
    handleNextFilm,
    handleSelectFilm,
    openShowTrailer,
    openFilmTrailer,
    closeTrailer,
    handleApplyFilter,
    handleClearFilter,
  } = useShowData();

  const router = useRouter();
  const t = useTranslations("landing");

  const handleOpenFilter = () => {
    const user = getStoredUser();
    if (!user) {
      router.push("/login");
      return;
    }
    setIsFilterModalOpen(true);
  };

  const handleWatchShow = () => {
    const user = getStoredUser();
    if (!user) {
      router.push("/login");
      return;
    }
    openShowTrailer();
  };

  const handleWatchFilm = (film: FilmCarouselItem) => {
    const user = getStoredUser();
    if (!user) {
      router.push("/login");
      return;
    }
    openFilmTrailer(film);
  };

  const isFilterActive =
    searchKeywords.trim().length > 0 || selectedGenre !== "All";

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0a0c] text-slate-900 dark:text-slate-100 transition-colors">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-10">
        {/* Hero Banner */}
        <HeroSection show={show} onWatchNow={handleWatchShow} />

        {/* Simple Search & Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
          {isFilterActive ? (
            <div className="flex items-center gap-2 flex-wrap text-xs">
              <span className="flex items-center gap-1.5 font-semibold text-amber-600 dark:text-amber-400">
                <Search className="w-3.5 h-3.5" />
                {t("activeFilter")}
              </span>
              {searchKeywords.trim() && (
                <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-medium">
                  &ldquo;{searchKeywords}&rdquo;
                </span>
              )}
              {selectedGenre !== "All" && (
                <span className="px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 font-medium border border-amber-500/20">
                  {t("genreLabel")} {selectedGenre}
                </span>
              )}
              <span className="text-slate-400 dark:text-slate-500">
                {t("sortLabel")} {sortBy}
              </span>
            </div>
          ) : (
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              {t("browseAndFilter")}
            </span>
          )}

          <div className="flex items-center gap-2">
            {isFilterActive && (
              <button
                type="button"
                onClick={handleClearFilter}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-medium text-slate-500 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>{t("clear")}</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleOpenFilter}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-amber-500" />
              <span>{isFilterActive ? t("adjust") : t("searchAndFilter")}</span>
            </button>
          </div>
        </div>

        {/* Spotlight Films (Clean Grid) */}
        <SelectedFilmsArc
          films={filteredFilms}
          activeIndex={activeFilmIndex}
          onPrev={handlePrevFilm}
          onNext={handleNextFilm}
          onSelectFilm={handleSelectFilm}
          onPlayFilm={handleWatchFilm}
        />

        {/* Featured Cast */}
        <ActorListSection actors={show.actors} />

        {/* Featured Film Chapters / Highlights */}
        <EpisodeListSection
          episodes={show.episodeList}
          onPlayEpisode={(ep) =>
            handleWatchFilm({
              id: ep.id,
              title: ep.title,
              posterUrl: ep.thumbnailUrl,
              backdropUrl: ep.thumbnailUrl,
              synopsis: ep.overview,
              year: show.year,
              genre: show.genres[0],
            })
          }
        />
      </main>

      {/* Filter Modal */}
      <SearchFilterModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        initialQuery={searchKeywords}
        initialGenre={selectedGenre}
        initialSortBy={sortBy as "Popularity" | "Latest" | "Top Rated"}
        onApply={handleApplyFilter}
        onClear={handleClearFilter}
      />

      {/* Trailer Watch Modal */}
      <WatchModal
        movie={trailerMovie}
        isOpen={isTrailerModalOpen}
        onClose={closeTrailer}
      />
    </div>
  );
}
