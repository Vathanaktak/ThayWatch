"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Search, Sun, Moon, Menu, LogOut } from "lucide-react";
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
    if (pathname === "/" || pathname === "/dashboard") return false;
    if (href === "/home") return pathname === "/home";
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
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/90 dark:bg-[#0a0a0c]/90 border-b border-slate-200/80 dark:border-slate-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center shrink-0"
          aria-label="ThayWatch home"
        >
          <Image
            src="/images/logo.svg"
            alt="ThayWatch logo"
            width={120}
            height={36}
            priority
            className="h-7 w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 text-sm font-medium">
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
                className={`px-3.5 py-1.5 rounded-lg transition-colors ${
                  active
                    ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 font-semibold"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/60"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Quick Search Trigger */}
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            className="inline-flex items-center gap-2 px-2.5 py-1.5 text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-100/80 dark:bg-slate-800/70 hover:bg-slate-200/70 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-700/70 rounded-xl transition-colors cursor-pointer"
            title={t("searchTitle")}
            aria-label={t("searchTitle")}
          >
            <Search className="w-3.5 h-3.5" />
            <kbd className="hidden md:inline font-mono text-[10px] px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-400">
              Ctrl K
            </kbd>
          </button>

          <LanguageSwitcher variant="navbar" />

          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"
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
                className={`flex items-center gap-2 rounded-full border px-2 py-1 text-xs font-semibold transition-colors ${
                  pathname === "/profiles"
                    ? "border-amber-500 bg-amber-500/10 text-amber-600 dark:text-amber-400"
                    : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-amber-400"
                }`}
              >
                <Image
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  width={24}
                  height={24}
                  className="h-6 w-6 rounded-full object-cover"
                  unoptimized
                />
                <span className="hidden md:inline">
                  {currentUser.name.split(" ")[0]}
                </span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="p-2 text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
                title={t("signOut")}
                aria-label={t("signOut")}
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="hidden sm:inline-flex px-3.5 py-1.5 text-xs font-semibold rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 transition-colors"
            >
              {t("signIn")}
            </Link>
          )}

          {/* Mobile Menu Button (Only visible below lg breakpoint) */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(true)}
            className="lg:hidden p-2 rounded-xl text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label={t("openMenu")}
            title={t("openMenu")}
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
