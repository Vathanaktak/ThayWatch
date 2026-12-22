"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Search, SlidersHorizontal, Sun, Moon, Menu, LogOut } from "lucide-react";
import { useState, useEffect } from "react";
import {
  clearStoredUser,
  getStoredUser,
  type DemoAccount,
} from "@/features/auth/hooks/useLogin";
import { SearchModal } from "./SearchModal";
import { MobileSidebar } from "./MobileSidebar";
import { executeThemeTransition } from "../utils/themeTransition";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { useTranslations } from "@/i18n/navigation";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("navbar");
  const [mounted, setMounted] = useState(false);
  const [user, setUser] = useState<DemoAccount | null>(null);
  const [isDark, setIsDark] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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
    const frameId = window.requestAnimationFrame(() => {
      setMounted(true);
      setUser(getStoredUser());

      const savedTheme = localStorage.getItem("theme");
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)",
      ).matches;
      const initialDark = savedTheme ? savedTheme === "dark" : prefersDark;
      setIsDark(initialDark);
      document.documentElement.classList.toggle("dark", initialDark);
    });

    const syncUser = () => setUser(getStoredUser());
    window.addEventListener("storage", syncUser);
    window.addEventListener("ThayWatch-session-changed", syncUser);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("storage", syncUser);
      window.removeEventListener("ThayWatch-session-changed", syncUser);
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
    { href: "/home", label: t("home") },
    { href: "/movies", label: t("movies") },
    { href: "/genres", label: t("genres") },
    { href: "/actors", label: t("actors") },
    { href: "/watchlist", label: t("watchlist") },
  ];

  const isActiveLink = (href: string) => {
    // On the landing page (/ or /dashboard), do not show any active menu item
    if (pathname === "/" || pathname === "/dashboard") return false;
    if (href === "/home") return pathname === "/home";
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    const activeUser = user ?? getStoredUser();
    if (!activeUser) {
      e.preventDefault();
      router.push(`/login?redirect=${encodeURIComponent(href)}`);
    }
  };

  const handleLogout = () => {
    clearStoredUser();
    setUser(null);
    router.push("/");
  };

  const currentUser = mounted ? user : null;

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/80 dark:bg-[#0a0a0c]/80 border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center group"
          aria-label="ThayWatch home"
        >
          <Image
            src="/images/logo.svg"
            alt="ThayWatch logo"
            width={120}
            height={36}
            priority
            className="h-8 w-auto object-contain transition-transform group-hover:scale-105"
          />
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-400">
          {navItems.map(({ href, label }) => {
            const active = isActiveLink(href);
            const destination = currentUser
              ? href
              : `/login?redirect=${encodeURIComponent(href)}`;

            return (
              <Link
                key={href}
                href={destination}
                onClick={(e) => handleNavClick(e, href)}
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

        {/* Right Section: Actions & Hamburger Menu Button */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            className="p-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
            title={t("searchTitle")}
            aria-label={t("searchTitle")}
          >
            <Search className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              const activeUser = user ?? getStoredUser();
              if (!activeUser) {
                router.push("/login?redirect=/movies");
              } else {
                router.push("/movies");
              }
            }}
            className="hidden sm:inline-flex p-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
            title={t("filterMoviesTitle")}
            aria-label={t("filterMoviesTitle")}
          >
            <SlidersHorizontal className="w-4 h-4" />
          </button>

          <LanguageSwitcher variant="navbar" />

          <button
            onClick={toggleTheme}
            className="p-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
            title={t("toggleThemeTitle")}
            aria-label={t("toggleThemeTitle")}
          >
            {mounted && isDark ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          {currentUser ? (
            <div className="hidden sm:flex items-center gap-1.5">
              <Link
                href="/profiles"
                className="flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-2 py-1.5 text-slate-700 shadow-sm transition-colors hover:border-amber-400 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200"
              >
                <Image
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  width={28}
                  height={28}
                  className="h-7 w-7 rounded-full object-cover ring-2 ring-amber-400/80"
                  unoptimized
                />
                <span className="hidden md:inline text-xs font-semibold">
                  {currentUser.name.split(" ")[0]}
                </span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="p-1.5 text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                title={t("signOut")}
                aria-label={t("signOut")}
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="hidden sm:inline-flex px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 transition-colors"
            >
              {t("signIn")}
            </Link>
          )}

          {/* Hamburger Menu Toggle Button (Top-Right aligned with Apple-style Close button) */}
          <button
            type="button"
            onClick={() => {
              const activeUser = user ?? getStoredUser();
              if (!activeUser) {
                router.push("/login");
              } else {
                setIsMobileMenuOpen(true);
              }
            }}
            className="p-2 rounded-xl text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            aria-label={currentUser ? t("openMenu") : t("signInToMenu")}
            title={currentUser ? t("openMenu") : t("signIn")}
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />

      <MobileSidebar
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        user={currentUser}
        mounted={mounted}
        isDark={isDark}
        toggleTheme={toggleTheme}
        handleLogout={handleLogout}
        onOpenSearch={() => setIsSearchOpen(true)}
      />
    </header>
  );
}
