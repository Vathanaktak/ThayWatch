"use client";

import React, { useEffect, useState } from "react";
import { MovieFilterBar } from "@/features/movies/components/MovieFilterBar";
import { MovieGrid } from "@/features/movies/components/MovieGrid";
import { MoviePagination } from "@/features/movies/components/MoivePagination";
import { useMoviesFilter } from "@/features/movies/hooks/useMoviesFilter";
import { INITIAL_MOVIES } from "@/features/movies/data";
import { MOCK_ACTORS } from "@/features/actors/service";
import { Movie } from "@/features/movies/types";
import MovieDetailPage from "@/features/movies/components/movieDetail/components/MovieDetailPage";
import { MovieDetail } from "@/features/movies/components/movieDetail/types";
import { useTranslations } from "@/i18n/navigation";

export default function ThayWatchApp() {
  const t = useTranslations("movies");
  const [isDark, setIsDark] = useState(true);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  useEffect(() => {
    const syncFavorites = () => {
      try {
        const raw = localStorage.getItem("ThayWatch_watchlist");
        if (!raw) {
          setFavorites([]);
          return;
        }
        const list = JSON.parse(raw);
        setFavorites(
          Array.isArray(list) ? list.map((m: { id: string }) => m.id) : [],
        );
      } catch {
        setFavorites([]);
      }
    };

    syncFavorites();
    window.addEventListener("storage", syncFavorites);
    window.addEventListener("ThayWatch-session-changed", syncFavorites);

    return () => {
      window.removeEventListener("storage", syncFavorites);
      window.removeEventListener("ThayWatch-session-changed", syncFavorites);
    };
  }, []);

  useEffect(() => {
    const syncTheme = () =>
      setIsDark(document.documentElement.classList.contains("dark"));
    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  const {
    moviesList,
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
    currentPage,
    setCurrentPage,
    totalPages,
    filteredMovies,
    paginatedMovies,
  } = useMoviesFilter(INITIAL_MOVIES);

  const toggleFavorite = (movieId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const movie = moviesList.find((m) => m.id === movieId);
    try {
      const raw = localStorage.getItem("ThayWatch_watchlist");
      const list = raw ? JSON.parse(raw) : [];
      const exists = favorites.includes(movieId);
      let updated;
      if (exists) {
        updated = list.filter((m: { id: string }) => m.id !== movieId);
        setFavorites((prev) => prev.filter((id) => id !== movieId));
      } else {
        if (movie) {
          updated = [
            ...list,
            {
              id: movie.id,
              title: movie.title,
              year: movie.year,
              rating: movie.rating,
              genre: movie.genre,
              posterUrl: movie.posterUrl,
              overview: movie.synopsis,
              director: movie.director,
            },
          ];
        } else {
          updated = list;
        }
        setFavorites((prev) => [...prev, movieId]);
      }
      localStorage.setItem("ThayWatch_watchlist", JSON.stringify(updated));
      window.dispatchEvent(new Event("storage"));
      window.dispatchEvent(new Event("ThayWatch-session-changed"));
    } catch {}
  };

  const themeClasses =
    "bg-slate-50 text-slate-900 dark:bg-[#0a0a0c] dark:text-slate-100 selection:bg-amber-400 selection:text-amber-950 dark:selection:bg-amber-500/30 dark:selection:text-amber-300";

  const mapMovieToDetail = (movie: Movie): MovieDetail => {
    const matchedActors = MOCK_ACTORS.filter(
      (actor) =>
        actor.knownFor.toLowerCase() === movie.title.toLowerCase() ||
        actor.additionalFilms?.some(
          (f) => f.toLowerCase() === movie.title.toLowerCase(),
        ) ||
        actor.filmography.some(
          (f) => f.title.toLowerCase() === movie.title.toLowerCase(),
        ),
    );
    const castSource =
      matchedActors.length > 0 ? matchedActors : MOCK_ACTORS.slice(0, 4);

    return {
      id: movie.id,
      title: movie.title,
      genres: [movie.genre],
      rating: movie.rating,
      reviewCount: 0,
      year: movie.year,
      duration: movie.duration,
      language: movie.language,
      director: movie.director,
      synopsis: movie.synopsis,
      posterUrl: movie.posterUrl,
      backdropUrl: movie.backdropUrl || movie.posterUrl,
      ratingBreakdown: [
        { stars: 5, count: 0 },
        { stars: 4, count: 0 },
        { stars: 3, count: 0 },
        { stars: 2, count: 0 },
        { stars: 1, count: 0 },
      ],
      cast: castSource.slice(0, 6).map((actor) => ({
        id: actor.id,
        name: actor.name,
        role: "Cast",
        avatarUrl: actor.avatarUrl,
      })),
      reviews: [],
      similarMovies: INITIAL_MOVIES.filter((item) => item.id !== movie.id)
        .slice(0, 6)
        .map((item) => ({
          id: item.id,
          title: item.title,
          year: item.year,
          rating: item.rating,
          posterUrl: item.posterUrl,
        })),
    };
  };

  if (selectedMovie) {
    return (
      <MovieDetailPage
        key={selectedMovie.id}
        initialMovie={mapMovieToDetail(selectedMovie)}
        onBack={() => setSelectedMovie(null)}
      />
    );
  }

  return (
    <div
      className={`min-h-screen font-sans transition-colors duration-300 ${themeClasses}`}
    >
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-slate-800/40 gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight flex items-center gap-3">
              <span>{t("title")}</span>
              <span className="text-xs sm:text-sm font-medium px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                {t("filmsFound", { count: filteredMovies.length })}
              </span>
            </h1>
            <p
              className={`mt-1 text-sm ${isDark ? "text-slate-400" : "text-slate-600"}`}
            >
              {t("subtitle")}
            </p>
          </div>

          <div className="flex items-center space-x-4 text-xs">
            <div
              className={`px-3 py-1.5 rounded-lg border ${isDark ? "bg-slate-900/60 border-slate-800 text-slate-300" : "bg-white border-slate-200 text-slate-700"}`}
            >
              <span className="text-slate-500">{t("bookmarks")}</span>{" "}
              <span className="font-bold text-amber-400">
                {favorites.length}
              </span>
            </div>
            <div
              className={`px-3 py-1.5 rounded-lg border ${isDark ? "bg-slate-900/60 border-slate-800 text-slate-300" : "bg-white border-slate-200 text-slate-700"}`}
            >
              <span className="text-slate-500">{t("totalDatabase")}</span>{" "}
              <span className="font-bold text-amber-400">
                {moviesList.length}
              </span>
            </div>
          </div>
        </div>

        <MovieFilterBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedGenre={selectedGenre}
          setSelectedGenre={setSelectedGenre}
          selectedYear={selectedYear}
          setSelectedYear={setSelectedYear}
          selectedLang={selectedLang}
          setSelectedLang={setSelectedLang}
          minRating={minRating}
          setMinRating={setMinRating}
          sortBy={sortBy}
          setSortBy={setSortBy}
          isDark={isDark}
        />

        <MovieGrid
          movies={paginatedMovies}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          onSelectMovie={setSelectedMovie}
          isDark={isDark}
        />

        <MoviePagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          isDark={isDark}
        />
      </main>
    </div>
  );
}
