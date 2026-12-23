"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  X,
  Home,
  Film,
  Clapperboard,
  Users,
  Bookmark,
  ArrowRight,
  Star,
  CornerDownLeft,
  Sparkles,
} from "lucide-react";
import { INITIAL_MOVIES } from "@/features/movies/data";
import { useMovieTitle } from "@/features/movies/translateMovie";
import { INITIAL_GENRES } from "@/features/genres/data";
import { MOCK_ACTORS } from "@/features/actors/service";
import {
  getTranslatedActorName,
  getTranslatedNationality,
} from "@/features/actors/translateActor";
import { getStoredUser } from "@/features/auth/hooks/useLogin";
import { useTranslations } from "@/i18n/navigation";

export type SearchCategory =
  | "all"
  | "pages"
  | "movies"
  | "genres"
  | "actors"
  | "watchlist";

export interface SearchResultItem {
  id: string;
  category: "pages" | "movies" | "genres" | "actors" | "watchlist";
  title: string;
  rawTitle?: string;
  subtitle: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
  image?: string;
  badge: string;
  badgeStyle: string;
  rating?: number;
  year?: number;
}

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const router = useRouter();
  const translateMovieTitle = useMovieTitle();
  const tActors = useTranslations("actors");
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<SearchCategory>("all");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [savedWatchlist, setSavedWatchlist] = useState<
    Array<{
      id: string;
      title: string;
      genre?: string;
      year?: number;
      posterUrl?: string;
    }>
  >([]);

  // Load user's saved watchlist from localStorage when modal opens
  useEffect(() => {
    if (!isOpen) return;
    try {
      const stored = localStorage.getItem("ThayWatch_watchlist");
      if (stored) {
        setSavedWatchlist(JSON.parse(stored));
      }
    } catch {
      setSavedWatchlist([]);
    }
  }, [isOpen]);

  // Focus input on open & lock background scroll
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
      return () => {
        clearTimeout(timer);
        document.body.style.overflow = "";
      };
    } else {
      document.body.style.overflow = "";
      setQuery("");
      setActiveCategory("all");
      setSelectedIndex(0);
    }
  }, [isOpen]);

  // Close on Escape & Arrow navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Static Core Navigation Pages
  const corePages: SearchResultItem[] = useMemo(
    () => [
      {
        id: "nav-home",
        category: "pages",
        title: "Home",
        subtitle: "Featured titles, spotlights & cinematic trending stories",
        href: "/",
        icon: Home,
        badge: "Page",
        badgeStyle:
          "bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20",
      },
      {
        id: "nav-movies",
        category: "pages",
        title: "Movies",
        subtitle: "Explore full film catalog, filter by year, rating & genre",
        href: "/movies",
        icon: Film,
        badge: "Page",
        badgeStyle:
          "bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20",
      },
      {
        id: "nav-genres",
        category: "pages",
        title: "Genres",
        subtitle:
          "Browse movies grouped by Action, Sci-Fi, Drama, Fantasy & more",
        href: "/genres",
        icon: Clapperboard,
        badge: "Page",
        badgeStyle:
          "bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20",
      },
      {
        id: "nav-actors",
        category: "pages",
        title: "Actors",
        subtitle:
          "Meet directors & actors, read biographies & explore filmographies",
        href: "/actors",
        icon: Users,
        badge: "Page",
        badgeStyle:
          "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20",
      },
      {
        id: "nav-watchlist",
        category: "pages",
        title: "Watchlist",
        subtitle: "Saved movies, bookmarks & your personal queue",
        href: "/watchlist",
        icon: Bookmark,
        badge: "Page",
        badgeStyle:
          "bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20",
      },
    ],
    [],
  );

  // Movie items
  const movieItems: SearchResultItem[] = useMemo(
    () =>
      INITIAL_MOVIES.map((movie) => ({
        id: `movie-${movie.id}`,
        category: "movies",
        title: translateMovieTitle(movie.title),
        rawTitle: movie.title,
        subtitle: `${movie.year} • ${movie.genre} • Dir. ${movie.director}`,
        href: "/movies",
        image: movie.posterUrl,
        rating: movie.rating,
        year: movie.year,
        badge: "Movie",
        badgeStyle:
          "bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20",
      })),
    [translateMovieTitle],
  );

  // Genre items
  const genreItems: SearchResultItem[] = useMemo(
    () =>
      INITIAL_GENRES.map((genre) => ({
        id: `genre-${genre.id}`,
        category: "genres",
        title: `${genre.title} Genre`,
        subtitle: `${genre.count || genre.films.length} films available`,
        href: "/genres",
        icon: Clapperboard,
        badge: "Genre",
        badgeStyle:
          "bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20",
      })),
    [],
  );

  // Actor items
  const actorItems: SearchResultItem[] = useMemo(
    () =>
      MOCK_ACTORS.map((actor) => ({
        id: `actor-${actor.id}`,
        category: "actors",
        title: getTranslatedActorName(actor.name, tActors),
        rawTitle: `${actor.name} ${actor.knownFor}`,
        subtitle: `${getTranslatedNationality(actor.nationality, tActors)} • ${tActors("knownForQuote", { title: translateMovieTitle(actor.knownFor) })}`,
        href: `/actors/${actor.id}`,
        image: actor.avatarUrl,
        badge: "Actor",
        badgeStyle:
          "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20",
      })),
    [tActors, translateMovieTitle],
  );

  // Watchlist items
  const watchlistItems: SearchResultItem[] = useMemo(
    () =>
      savedWatchlist.map((m) => ({
        id: `watchlist-${m.id}`,
        category: "watchlist",
        title: translateMovieTitle(m.title),
        rawTitle: m.title,
        subtitle: `Watchlist item • ${m.year || 2024} • ${m.genre || "Film"}`,
        href: "/watchlist",
        image: m.posterUrl,
        badge: "Watchlist",
        badgeStyle:
          "bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20",
      })),
    [savedWatchlist, translateMovieTitle],
  );

  // Filtered Results
  const filteredResults = useMemo(() => {
    const q = query.trim().toLowerCase();

    const allItems: SearchResultItem[] = [
      ...corePages,
      ...movieItems,
      ...genreItems,
      ...actorItems,
      ...watchlistItems,
    ];

    return allItems.filter((item) => {
      // Category filter
      if (activeCategory !== "all" && item.category !== activeCategory) {
        return false;
      }

      // Query filter
      if (!q) return true;

      const titleMatch = item.title.toLowerCase().includes(q);
      const rawTitleMatch = item.rawTitle
        ? item.rawTitle.toLowerCase().includes(q)
        : false;
      const subtitleMatch = item.subtitle.toLowerCase().includes(q);
      const categoryMatch = item.category.toLowerCase().includes(q);

      return titleMatch || rawTitleMatch || subtitleMatch || categoryMatch;
    });
  }, [
    query,
    activeCategory,
    corePages,
    movieItems,
    genreItems,
    actorItems,
    watchlistItems,
  ]);

  // Keep selected index in bounds
  useEffect(() => {
    setSelectedIndex(0);
  }, [query, activeCategory]);

  const handleSelect = (item: SearchResultItem) => {
    onClose();
    const user = getStoredUser();
    const isPublicRoute =
      item.href === "/" ||
      item.href === "/login" ||
      item.href === "/register";
    if (!user && !isPublicRoute) {
      router.push(`/login?redirect=${encodeURIComponent(item.href)}`);
      return;
    }
    router.push(item.href);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (filteredResults.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredResults.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex(
        (prev) => (prev - 1 + filteredResults.length) % filteredResults.length,
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      const selected = filteredResults[selectedIndex];
      if (selected) {
        handleSelect(selected);
      }
    }
  };

  const categories: Array<{ id: SearchCategory; label: string }> = [
    { id: "all", label: "All" },
    { id: "pages", label: "Pages" },
    { id: "movies", label: "Movies" },
    { id: "genres", label: "Genres" },
    { id: "actors", label: "Actors" },
    { id: "watchlist", label: "Watchlist" },
  ];

  const popularKeywords = [
    "Home",
    "Movies",
    "Genres",
    "Actors",
    "Watchlist",
    "Horror",
    "Reatrei",
    "Tum Teav",
  ];

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 sm:px-6">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: -10 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className="relative w-full max-w-2xl bg-white dark:bg-[#121319] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[80vh]"
          onKeyDown={handleKeyDown}
        >
          {/* Search Input Bar */}
          <div className="flex items-center px-4 py-3.5 border-b border-slate-200 dark:border-slate-800 gap-3">
            <Search className="w-5 h-5 text-amber-500 shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Home, Movies, Genres, Actors, Watchlist..."
              className="flex-1 bg-transparent border-0 outline-none text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 text-sm sm:text-base font-normal"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="px-2 py-1 text-xs rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              ESC
            </button>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-slate-100 dark:border-slate-800/60 overflow-x-auto no-scrollbar bg-slate-50/50 dark:bg-slate-900/30 text-xs">
            <span className="text-slate-400 dark:text-slate-500 font-medium mr-1 hidden sm:inline">
              Filter:
            </span>
            {categories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3 py-1 rounded-full font-medium transition-all ${
                    active
                      ? "bg-amber-500 text-slate-950 shadow-sm"
                      : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-amber-400/50"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Results List / Suggestions */}
          <div className="flex-1 overflow-y-auto p-3 space-y-1 max-h-[50vh]">
            {/* If no query and category is all, show Quick Navigation header & Popular suggestions */}
            {!query && activeCategory === "all" && (
              <div className="mb-3 px-2 pt-1">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span>Popular Searches</span>
                </div>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {popularKeywords.map((kw) => (
                    <button
                      key={kw}
                      type="button"
                      onClick={() => setQuery(kw)}
                      className="px-2.5 py-1 rounded-lg text-xs bg-slate-100 dark:bg-slate-800 hover:bg-amber-500/10 hover:text-amber-500 dark:hover:text-amber-400 text-slate-600 dark:text-slate-300 transition-colors"
                    >
                      {kw}
                    </button>
                  ))}
                </div>

                <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                  Quick Navigation
                </div>
              </div>
            )}

            {filteredResults.length === 0 ? (
              <div className="py-12 text-center">
                <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                  No results found for &ldquo;{query}&rdquo;
                </p>
                <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                  Try searching for &quot;Home&quot;, &quot;Movies&quot;,
                  &quot;Genres&quot;, &quot;Actors&quot;, or
                  &quot;Watchlist&quot;
                </p>
              </div>
            ) : (
              filteredResults.map((item, index) => {
                const isSelected = index === selectedIndex;
                const Icon = item.icon;

                return (
                  <div
                    key={item.id}
                    onClick={() => handleSelect(item)}
                    onMouseEnter={() => setSelectedIndex(index)}
                    className={`group flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all ${
                      isSelected
                        ? "bg-amber-500/10 dark:bg-amber-500/15 border border-amber-500/30"
                        : "hover:bg-slate-100 dark:hover:bg-slate-800/60 border border-transparent"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {/* Item Thumbnail or Icon */}
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-10 h-10 rounded-lg object-cover ring-1 ring-slate-200 dark:ring-slate-700 shrink-0"
                        />
                      ) : Icon ? (
                        <div
                          className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                            isSelected
                              ? "bg-amber-500 text-slate-950 font-bold"
                              : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 group-hover:text-amber-500"
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                      ) : (
                        <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
                          <Film className="w-5 h-5 text-slate-500" />
                        </div>
                      )}

                      {/* Item Text Info */}
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <h4
                            className={`text-sm font-semibold truncate ${
                              isSelected
                                ? "text-amber-600 dark:text-amber-400"
                                : "text-slate-800 dark:text-slate-100"
                            }`}
                          >
                            {item.title}
                          </h4>
                          {item.rating && (
                            <span className="flex items-center gap-0.5 text-xs text-amber-500 font-semibold">
                              <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                              {item.rating}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Right category pill & enter icon */}
                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-md ${item.badgeStyle}`}
                      >
                        {item.badge}
                      </span>
                      {isSelected ? (
                        <CornerDownLeft className="w-4 h-4 text-amber-500 hidden sm:block" />
                      ) : (
                        <ArrowRight className="w-4 h-4 text-slate-300 dark:text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity hidden sm:block" />
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Modal Footer Shortcuts */}
          <div className="px-4 py-2.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/60 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-[10px]">
                  ↑↓
                </kbd>
                Navigate
              </span>
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-[10px]">
                  ↵
                </kbd>
                Select
              </span>
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-[10px]">
                  ESC
                </kbd>
                Close
              </span>
            </div>
            <span>
              {filteredResults.length}{" "}
              {filteredResults.length === 1 ? "result" : "results"}
            </span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
