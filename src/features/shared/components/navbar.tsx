"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Search, SlidersHorizontal, Sun, Moon } from "lucide-react";
import { useState, useEffect } from "react";
import {
  clearStoredUser,
  getStoredUser,
  type DemoAccount,
} from "@/features/auth/hooks/useLogin";
import { SearchModal } from "./SearchModal";
import { executeThemeTransition } from "../utils/themeTransition";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [user, setUser] = useState<DemoAccount | null>(null);
  const [isDark, setIsDark] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    setMounted(true);
    const syncUser = () => setUser(getStoredUser());
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    const currentTheme = savedTheme ? savedTheme === "dark" : prefersDark;

    setIsDark(currentTheme);
    document.documentElement.classList.toggle("dark", currentTheme);
    syncUser();

    window.addEventListener("storage", syncUser);
    window.addEventListener("cineverse-session-changed", syncUser);

    return () => {
      window.removeEventListener("storage", syncUser);
      window.removeEventListener("cineverse-session-changed", syncUser);
    };
  }, []);

  const toggleTheme = (e: React.MouseEvent<HTMLButtonElement>) => {
    executeThemeTransition(e, () => {
      const nextTheme = !isDark;
      setIsDark(nextTheme);
      document.documentElement.classList.toggle("dark", nextTheme);
      localStorage.setItem("theme", nextTheme ? "dark" : "light");
    });
  };

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/movies", label: "Movies" },
    { href: "/genres", label: "Genres" },
    { href: "/actors", label: "Actors" },
    { href: "/watchlist", label: "Watchlist" },
  ];

  const isActiveLink = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleLogout = () => {
    clearStoredUser();
    setUser(null);
    router.push("/");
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
          {navItems.map(({ href, label }) => {
            const active = isActiveLink(href);

            return (
              <Link
                key={href}
                href={href}
                className={
                  active
                    ? "text-amber-500 dark:text-amber-400 font-semibold"
                    : "hover:text-slate-900 dark:hover:text-white transition-colors"
                }
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            className="p-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
            title="Search (Ctrl+K)"
            aria-label="Open search dialog"
          >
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
            {mounted && isDark ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          {mounted && user ? (
            <div className="flex items-center gap-3">
              <Link
                href="/profiles"
                className="flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-2 py-1.5 text-slate-700 shadow-sm transition-colors hover:border-amber-400 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200"
              >
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="h-8 w-8 rounded-full object-cover ring-2 ring-amber-400/80"
                />
                <span className="hidden sm:inline text-sm font-semibold">
                  {user.name.split(" ")[0]}
                </span>
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="px-4 py-1.5 text-xs font-semibold rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 transition-colors"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </header>
  );
}
