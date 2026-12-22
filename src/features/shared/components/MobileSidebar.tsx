"use client";

import React, { useEffect, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import {
  X,
  ArrowUpRight,
  Search,
  Sun,
  Moon,
  LogOut,
  Languages,
} from "lucide-react";
import { type DemoAccount } from "@/features/auth/hooks/useLogin";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { useTranslations } from "@/i18n/navigation";

interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  user: DemoAccount | null;
  mounted: boolean;
  isDark: boolean;
  toggleTheme: (e: React.MouseEvent<HTMLButtonElement>) => void;
  handleLogout: () => void;
  onOpenSearch: () => void;
}

function subscribeWatchlist(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener("ThayWatch-session-changed", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("ThayWatch-session-changed", callback);
  };
}

function getWatchlistCountSnapshot(): number {
  if (typeof window === "undefined") return 0;
  try {
    const raw = localStorage.getItem("ThayWatch_watchlist");
    if (!raw) return 0;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.length : 0;
  } catch {
    return 0;
  }
}

function getWatchlistCountServerSnapshot(): number {
  return 0;
}

const overlayVariants: Variants = {
  initial: {
    opacity: 0,
    y: -20,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: [0.16, 1, 0.3, 1],
      staggerChildren: 0.05,
      delayChildren: 0.06,
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: 0.25,
      ease: [0.16, 1, 0.3, 1],
      staggerChildren: 0.03,
      staggerDirection: -1,
    },
  },
};

const itemVariants: Variants = {
  initial: {
    opacity: 0,
    y: -14,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: [0.16, 1, 0.3, 1],
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: {
      duration: 0.2,
      ease: "easeIn",
    },
  },
};

export function MobileSidebar({
  isOpen,
  onClose,
  user,
  mounted,
  isDark,
  toggleTheme,
  handleLogout,
  onOpenSearch,
}: MobileSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const tNav = useTranslations("navbar");
  const t = useTranslations("sidebar");
  const prevPathnameRef = useRef(pathname);

  // Sync watchlist count safely
  const watchlistCount = useSyncExternalStore(
    subscribeWatchlist,
    getWatchlistCountSnapshot,
    getWatchlistCountServerSnapshot,
  );

  // Automatically close menu when pathname changes
  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      onClose();
    }
  }, [pathname, onClose]);

  // Lock body scroll when navigation menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    } else {
      document.body.style.overflow = "";
    }
  }, [isOpen]);

  // Close on Escape key press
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

  const navLinks = [
    {
      href: "/home",
      label: tNav("home"),
      tagline: t("homeTagline"),
    },
    {
      href: "/movies",
      label: tNav("movies"),
      tagline: t("moviesTagline"),
    },
    {
      href: "/genres",
      label: tNav("genres"),
      tagline: t("genresTagline"),
    },
    {
      href: "/actors",
      label: tNav("actors"),
      tagline: t("actorsTagline"),
    },
    {
      href: "/watchlist",
      label: tNav("watchlist"),
      tagline: t("watchlistTagline"),
      count: watchlistCount,
    },
  ];

  const isActiveLink = (href: string) => {
    // On the landing page (/ or /dashboard), do not show any active menu item
    if (pathname === "/" || pathname === "/dashboard") return false;
    if (href === "/home") return pathname === "/home";
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <motion.div
          key="apple-mobile-nav"
          variants={overlayVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="fixed inset-0 z-50 h-screen h-dvh w-screen flex flex-col justify-between bg-black/95 dark:bg-[#07080a]/98 backdrop-blur-2xl text-white overflow-y-auto no-scrollbar"
          role="dialog"
          aria-label="Full-screen navigation menu"
          aria-modal="true"
        >
          {/* Header Bar: Brand Logo & Top-Right Close Button */}
          <div className="w-full border-b border-white/10 shrink-0">
            <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 sm:h-20 flex items-center justify-between">
              {/* Brand Logo */}
              <Link
                href="/"
                onClick={onClose}
                className="flex items-center gap-2.5 group"
              >
                <div className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center font-bold text-slate-950 text-sm shadow-md group-hover:scale-105 transition-transform">
                  c
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-lg text-white tracking-wide leading-none">
                    ThayWatch
                  </span>
                  <span className="text-[10px] text-amber-400 font-medium">
                    {t("cinematicHub")}
                  </span>
                </div>
              </Link>

              {/* Close (X) Button at Top-Right */}
              <button
                type="button"
                onClick={onClose}
                className="p-2.5 -mr-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-all focus:outline-none focus:ring-2 focus:ring-amber-400/50 group"
                aria-label={t("closeMenu")}
                title={t("closeMenu")}
              >
                <X className="w-6 h-6 stroke-[2] group-hover:rotate-90 transition-transform duration-200" />
              </button>
            </div>
          </div>

          {/* Central Main Content: Vertical Bold Links in Apple Style */}
          <div className="flex-1 max-w-4xl w-full mx-auto px-6 sm:px-12 py-8 sm:py-12 flex flex-col justify-center">
            {/* Quick Search Shortcut */}
            <motion.div variants={itemVariants} className="mb-6 sm:mb-8">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenSearch();
                }}
                className="w-full flex items-center gap-3 px-4 py-3 sm:py-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-amber-400/40 text-slate-400 hover:text-white transition-all text-sm group"
              >
                <Search className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform shrink-0" />
                <span className="flex-1 text-left text-xs sm:text-sm">
                  {t("searchPlaceholder")}
                </span>
                <span className="px-2 py-0.5 rounded bg-white/10 text-[10px] font-mono text-slate-400 border border-white/10">
                  Ctrl+K
                </span>
              </button>
            </motion.div>

            {/* Vertical Navigation Links */}
            <nav className="flex flex-col divide-y divide-white/10 border-y border-white/10">
              {navLinks.map(({ href, label, tagline, count }) => {
                const active = isActiveLink(href);
                const destination = user
                  ? href
                  : `/login?redirect=${encodeURIComponent(href)}`;

                return (
                  <motion.div key={href} variants={itemVariants}>
                    <Link
                      href={destination}
                      onClick={(e) => {
                        onClose();
                        if (!user) {
                          e.preventDefault();
                          router.push(
                            `/login?redirect=${encodeURIComponent(href)}`,
                          );
                        }
                      }}
                      className="group flex items-center justify-between py-3.5 sm:py-5 px-2 -mx-2 rounded-xl transition-all duration-200"
                    >
                      <div className="flex flex-col">
                        <div className="flex items-center gap-3">
                          <span
                            className={`text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight transition-colors duration-200 ${
                              active
                                ? "text-amber-400"
                                : "text-white/90 group-hover:text-white"
                            }`}
                          >
                            {label}
                          </span>

                          {count !== undefined && count > 0 && (
                            <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/40">
                              {count}
                            </span>
                          )}

                          {active && (
                            <span className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]" />
                          )}
                        </div>

                        <span className="text-xs sm:text-sm text-slate-400 group-hover:text-slate-300 transition-colors mt-0.5 hidden sm:block">
                          {tagline}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-slate-500 group-hover:text-amber-400 transition-colors">
                        <ArrowUpRight className="w-5 h-5 sm:w-7 sm:h-7 opacity-40 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-200" />
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>
          </div>

          {/* Bottom Footer Section: Theme Switch, Language Switch & Account Controls */}
          <div className="w-full border-t border-white/10 bg-white/[0.02] shrink-0">
            <div className="max-w-4xl mx-auto px-6 sm:px-12 py-5 sm:py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
              {/* Theme & Language Controls */}
              <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto justify-between sm:justify-start">
                <div className="flex items-center gap-2.5">
                  <div className="flex items-center gap-1.5">
                    {mounted && isDark ? (
                      <Moon className="w-4 h-4 text-amber-400" />
                    ) : (
                      <Sun className="w-4 h-4 text-amber-400" />
                    )}
                    <span>{t("appearance")}</span>
                  </div>
                  <button
                    type="button"
                    onClick={toggleTheme}
                    className="px-3 py-1.5 rounded-full font-medium bg-white/10 hover:bg-white/20 text-white transition-colors border border-white/10"
                  >
                    {mounted && isDark ? t("darkTheme") : t("lightTheme")}
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <Languages className="w-4 h-4 text-amber-400" />
                  <span>{t("language")}</span>
                  <LanguageSwitcher variant="sidebar" />
                </div>
              </div>

              {/* User Session Profile or Sign In */}
              {mounted && user ? (
                <div className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto">
                  <Link
                    href="/profiles"
                    onClick={onClose}
                    className="flex items-center gap-2.5 text-white hover:text-amber-400 transition-colors"
                  >
                    <Image
                      src={user.avatar}
                      alt={user.name}
                      width={28}
                      height={28}
                      className="w-7 h-7 rounded-full object-cover ring-2 ring-amber-400/80"
                      unoptimized
                    />
                    <span className="font-semibold text-xs">{user.name}</span>
                  </Link>

                  <button
                    type="button"
                    onClick={() => {
                      handleLogout();
                      onClose();
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-rose-500/20 text-slate-300 hover:text-rose-400 border border-white/10 transition-colors text-xs"
                    title={t("logout")}
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>{t("logout")}</span>
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto">
                  <span className="hidden sm:inline text-slate-500">
                    {t("welcome")}
                  </span>
                  <Link
                    href="/login"
                    onClick={onClose}
                    className="px-5 py-1.5 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-xs transition-colors shadow-sm"
                  >
                    {t("signIn")}
                  </Link>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
