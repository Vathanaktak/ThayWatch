"use client";

import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, X, Search, Sparkles } from "lucide-react";
import { HeroSection } from "@/features/dashboard/landing/components/HeroSection";
import { ActorListSection } from "@/features/dashboard/landing/components/ActorListSection";
import { SelectedFilmsArc } from "@/features/dashboard/landing/components/SelectedFilmsArc";
import { SearchFilterModal } from "@/features/dashboard/landing/components/SearchFilterModal";
import { EpisodeListSection } from "@/features/dashboard/landing/components/EpisodeListSection";
import { useShowData } from "@/features/dashboard/landing/useDataDetail";
import { WatchModal } from "@/features/home/components/WatchModal";
import { getStoredUser } from "@/features/auth/hooks/useLogin";
import { useTranslations } from "@/i18n/navigation";

export default function StudyGroupPage() {
  const {
    show,
    activeFilmIndex,
    isFilterModalOpen,
    searchKeywords,
    selectedGenre,
    sortBy,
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

  const handleWatchFilm = (film: any) => {
    const user = getStoredUser();
    if (!user) {
      router.push("/login");
      return;
    }
    openFilmTrailer(film);
  };

  const isFilterActive = searchKeywords.trim().length > 0 || selectedGenre !== "All";

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0a0c] text-slate-900 dark:text-slate-100 transition-colors selection:bg-rose-500 selection:text-white relative overflow-hidden">
      {/* Background ambient lighting effects with breathing animation */}
      <motion.div
        animate={{ opacity: [0.65, 0.95, 0.65] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-gradient-to-b from-rose-500/10 via-amber-500/5 to-transparent blur-3xl pointer-events-none -z-10 dark:from-rose-600/15 dark:via-amber-500/5"
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8 sm:space-y-12">
        {/* Active Filter Pill Bar (shown if user searched or filtered) */}
        <AnimatePresence>
          {isFilterActive && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-sm transition-all"
            >
              <div className="flex items-center gap-2 flex-wrap text-xs">
                <span className="flex items-center gap-1.5 font-bold text-rose-600 dark:text-rose-400">
                  <Search className="w-3.5 h-3.5" />
                  {t("activeFilter")}
                </span>
                {searchKeywords.trim() && (
                  <span className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold">
                    &ldquo;{searchKeywords}&rdquo;
                  </span>
                )}
                {selectedGenre !== "All" && (
                  <span className="px-2.5 py-1 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-300 font-semibold border border-rose-500/20">
                    {t("genreLabel")} {selectedGenre}
                  </span>
                )}
                <span className="text-slate-400 dark:text-slate-500 text-[11px]">
                  {t("sortLabel")} {sortBy}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleOpenFilter}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>{t("adjust")}</span>
                </button>
                <button
                  type="button"
                  onClick={handleClearFilter}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 transition-colors"
                  title={t("clear")}
                >
                  <X className="w-3.5 h-3.5" />
                  <span>{t("clear")}</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hero Section: Study Group punching pose + WATCH NOW */}
        <HeroSection
          show={show}
          onWatchNow={handleWatchShow}
          onNextBanner={handleNextFilm}
        />

        {/* Quick Filter Bar Trigger */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-white/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 shadow-sm backdrop-blur-sm"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              {t("browseAndFilter")}
            </span>
          </div>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={handleOpenFilter}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold transition-colors cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-rose-500" />
            <span>{t("searchAndFilter")}</span>
          </motion.button>
        </motion.div>

        {/* Actor List: Featured Lead Cast */}
        <ActorListSection actors={show.actors} />

        {/* Episode Guide List */}
        <EpisodeListSection
          episodes={show.episodeList}
          onPlayEpisode={(ep) =>
            handleWatchFilm({
              id: ep.id,
              title: `${show.title} - Ep ${ep.episodeNumber}: ${ep.title}`,
              posterUrl: ep.thumbnailUrl,
              backdropUrl: ep.thumbnailUrl,
              synopsis: ep.overview,
              year: show.year,
              genre: show.genres[0],
            })
          }
        />

        {/* Bottom Arc Disc: Squid Game 2, Study Group, Moving */}
        <SelectedFilmsArc
          films={show.selectedFilms}
          activeIndex={activeFilmIndex}
          onPrev={handlePrevFilm}
          onNext={handleNextFilm}
          onSelectFilm={handleSelectFilm}
          onPlayFilm={handleWatchFilm}
        />
      </main>

      {/* React Hook Form + Zod Search Modal */}
      <SearchFilterModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        initialQuery={searchKeywords}
        initialGenre={selectedGenre}
        initialSortBy={sortBy as any}
        onApply={handleApplyFilter}
        onClear={handleClearFilter}
      />

      {/* Interactive Trailer Watch Modal */}
      <WatchModal
        movie={trailerMovie}
        isOpen={isTrailerModalOpen}
        onClose={closeTrailer}
      />
    </div>
  );
}