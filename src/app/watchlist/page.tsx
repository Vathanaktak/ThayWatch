"use client";

import React, { useState, useMemo } from "react";
// import { Navbar } from "@/features/navigation/components/Navbar";
// import { Footer } from "@/features/movies/components/Footer";
import { WatchlistHeader } from "@/features/watchlist/components/WatchlistHeader";
import { EmptyWatchlist } from "@/features/watchlist/components/EmptyWatchlist";
import { FilterBar } from "@/features/watchlist/components/FilterBar";
import { MovieGrid } from "@/features/watchlist/components/MovieGrid";
import { AddFilmModal } from "@/features/watchlist/components/AddFilmModal";
import { useWatchlist } from "@/features/watchlist/hooks/useWatchlist";
import { Movie } from "@/features/watchlist/types";
import { useMovieTitle } from "@/features/movies/translateMovie";
import { useTranslations } from "@/i18n/navigation";

export default function WatchlistPage() {
  const t = useTranslations("watchlist");
  const translateTitle = useMovieTitle();
  const { watchlist, watchlistIds, toggleFavorite, addMovie } = useWatchlist();

  // Modal and Interactive States
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  // Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All Genres");
  const [selectedYear, setSelectedYear] = useState("All Years");

  // Derive unique Genres and Years dynamically from current watchlist
  const genres = useMemo(() => {
    const list = Array.from(new Set(watchlist.map((m) => m.genre).filter(Boolean)));
    return list.sort();
  }, [watchlist]);

  const years = useMemo(() => {
    const list = Array.from(new Set(watchlist.map((m) => m.year.toString())));
    return list.sort((a, b) => Number(b) - Number(a));
  }, [watchlist]);

  // Filter Watchlist movies based on active criteria
  const filteredWatchlist = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return watchlist.filter((movie) => {
      const matchesSearch =
        movie.title.toLowerCase().includes(q) ||
        translateTitle(movie.title).toLowerCase().includes(q) ||
        movie.director?.toLowerCase().includes(q);

      const matchesGenre =
        selectedGenre === "All Genres" || movie.genre === selectedGenre;

      const matchesYear =
        selectedYear === "All Years" || movie.year.toString() === selectedYear;

      return matchesSearch && matchesGenre && matchesYear;
    });
  }, [watchlist, searchQuery, selectedGenre, selectedYear, translateTitle]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0a0c] text-slate-900 dark:text-slate-100 flex flex-col justify-between transition-colors">
      <div>
        {/* Navigation Bar */}
        {/* <Navbar onOpenAddModal={() => setIsAddModalOpen(true)} /> */}

        {/* Page Container */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          {/* Section Header */}
          <WatchlistHeader count={watchlist.length} />

          {/* Conditional Display: Empty State vs Filtered Grid */}
          {watchlist.length === 0 ? (
            <EmptyWatchlist />
          ) : (
            <div className="space-y-6">
              {/* Search and Filters */}
              <FilterBar
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                selectedGenre={selectedGenre}
                setSelectedGenre={setSelectedGenre}
                selectedYear={selectedYear}
                setSelectedYear={setSelectedYear}
                genres={genres}
                years={years}
              />

              {/* Grid or Filter Empty State */}
              {filteredWatchlist.length === 0 ? (
                <div className="text-center py-16 bg-slate-100 dark:bg-slate-900/40 rounded-2xl border border-slate-200 dark:border-slate-800">
                  <p className="text-slate-500 dark:text-slate-400 text-sm">
                    {t("noMatch")}
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedGenre("All Genres");
                      setSelectedYear("All Years");
                    }}
                    className="mt-3 text-xs font-semibold text-amber-500 hover:text-amber-400 transition-colors"
                  >
                    {t("resetFilters")}
                  </button>
                </div>
              ) : (
                <MovieGrid
                  movies={filteredWatchlist}
                  watchlistIds={watchlistIds}
                  onToggleFavorite={(id, e) => {
                    const target = watchlist.find((m) => m.id === id);
                    if (target) toggleFavorite(target, e);
                  }}
                  onSelectMovie={(movie) => setSelectedMovie(movie)}
                />
              )}
            </div>
          )}
        </main>
      </div>

      {/* Footer */}
      {/* <Footer /> */}

      {/* Add Film Modal */}
      <AddFilmModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddFilm={(newMovie) => addMovie(newMovie)}
      />
    </div>
  );
}