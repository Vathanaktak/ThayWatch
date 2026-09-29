"use client";

import { useState, useEffect, type MouseEvent } from "react";
import type { Movie } from "../types";

export function useWatchlist() {
  const [watchlist, setWatchlist] = useState<Movie[]>([]);
  const [watchlistIds, setWatchlistIds] = useState<string[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("ThayWatch_watchlist");
    if (saved) {
      try {
        const parsed: Movie[] = JSON.parse(saved);
        setWatchlist(parsed);
        setWatchlistIds(parsed.map((m) => m.id));
      } catch (e) {
        console.error("Failed to parse watchlist from localStorage", e);
      }
    }
  }, []);

  const saveWatchlist = (movies: Movie[]) => {
    setWatchlist(movies);
    setWatchlistIds(movies.map((m) => m.id));
    localStorage.setItem("ThayWatch_watchlist", JSON.stringify(movies));
  };

  const toggleFavorite = (movie: Movie, e?: MouseEvent) => {
    if (e) e.stopPropagation();
    const exists = watchlistIds.includes(movie.id);
    const updated = exists
      ? watchlist.filter((m) => m.id !== movie.id)
      : [...watchlist, movie];
    saveWatchlist(updated);
  };

  const addMovie = (movie: Movie) => {
    if (!watchlistIds.includes(movie.id)) {
      saveWatchlist([movie, ...watchlist]);
    }
  };

  return {
    watchlist,
    watchlistIds,
    toggleFavorite,
    addMovie,
  };
}
