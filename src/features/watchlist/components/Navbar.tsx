"use client";

import Link from "next/link";
import { Search, SlidersHorizontal, Plus } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

interface NavbarProps {
  onOpenAddModal?: () => void;
}

export function Navbar({ onOpenAddModal }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/80 dark:bg-[#0a0a0c]/80 border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-amber-500 flex items-center justify-center font-bold text-slate-950 text-sm">
            c
          </div>
          <span className="font-bold text-lg text-slate-900 dark:text-white tracking-wide">
            ThayWatch
          </span>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-400">
          <Link
            href="/"
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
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
            href="/watchlist"
            className="text-amber-500 dark:text-amber-400 font-semibold"
          >
            Watchlist
          </Link>
        </nav>

        {/* Search & Actions */}
        <div className="flex items-center gap-3">
          <button className="p-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
            <Search className="w-4 h-4" />
          </button>
          <button className="p-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
            <SlidersHorizontal className="w-4 h-4" />
          </button>

          <ThemeToggle />

          {onOpenAddModal && (
            <button
              onClick={onOpenAddModal}
              className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 transition-colors flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Film</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
