"use client";

import Link from "next/link";
import { Search, SlidersHorizontal, Sun, Moon } from "lucide-react";
import { useState, useEffect } from "react";

export function Navbar() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === "undefined") return false;

    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      return savedTheme === "dark";
    }

    return document.documentElement.classList.contains("dark");
  });

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    const currentTheme = savedTheme ? savedTheme === "dark" : prefersDark;

    setIsDark(currentTheme);
    document.documentElement.classList.toggle("dark", currentTheme);
  }, []);

  const toggleTheme = () => {
    const nextTheme = !isDark;
    setIsDark(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme);
    localStorage.setItem("theme", nextTheme ? "dark" : "light");
  };

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/80 dark:bg-[#0a0a0c]/80 border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-amber-500 flex items-center justify-center font-bold text-slate-950 text-sm">
            c
          </div>
          <span className="font-bold text-lg text-slate-900 dark:text-white tracking-wide">
            CineVerse
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-400">
          <Link
            href="/"
            className="text-amber-500 dark:text-amber-400 font-semibold"
          >
            Home
          </Link>
          <Link
            href="/movies"
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            Movies
          </Link>
          <Link
            href="/genres"
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            Genres
          </Link>
          <Link
            href="/actors"
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            Actors
          </Link>
          <Link
            href="/watchlist"
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            Watchlist
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <button className="p-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
            <Search className="w-4 h-4" />
          </button>
          <button className="p-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
            <SlidersHorizontal className="w-4 h-4" />
          </button>

          <button
            onClick={toggleTheme}
            className="p-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
            title="Toggle theme"
          >
            {isDark ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          <Link
            href="/login"
            className="px-4 py-1.5 text-xs font-semibold rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 transition-colors"
          >
            Sign In
          </Link>
        </div>
      </div>
    </header>
  );
}
