"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  getStoredUser,
  type DemoAccount,
} from "@/features/auth/hooks/useLogin";
import { useTranslations } from "@/i18n/navigation";

export function Footer() {
  const t = useTranslations("footer");
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [user, setUser] = useState<DemoAccount | null>(null);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      setMounted(true);
      setUser(getStoredUser());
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

  const currentUser = mounted ? user : null;

  const getProtectedHref = (href: string) =>
    currentUser ? href : `/login?redirect=${encodeURIComponent(href)}`;

  const handleProtectedClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    const activeUser = user ?? getStoredUser();
    if (!activeUser) {
      e.preventDefault();
      router.push(`/login?redirect=${encodeURIComponent(href)}`);
    }
  };

  return (
    <footer className="w-full border-t border-slate-200 dark:border-slate-800/60 bg-white dark:bg-[#070709] text-slate-600 dark:text-slate-400 text-xs py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-3">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/images/logo.svg"
                alt="ThayWatch logo"
                width={120}
                height={36}
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p className="text-slate-500 dark:text-slate-400 max-w-sm text-xs leading-relaxed">
              {t("tagline")}
            </p>
          </div>

          {/* Links Column 1: Browse */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-300">
              {t("browse")}
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href={getProtectedHref("/home")}
                  onClick={(e) => handleProtectedClick(e, "/home")}
                  className="hover:text-amber-500 transition-colors"
                >
                  {t("home")}
                </Link>
              </li>
              <li>
                <Link
                  href={getProtectedHref("/movies")}
                  onClick={(e) => handleProtectedClick(e, "/movies")}
                  className="hover:text-amber-500 transition-colors"
                >
                  {t("movies")}
                </Link>
              </li>
              <li>
                <Link
                  href={getProtectedHref("/genres")}
                  onClick={(e) => handleProtectedClick(e, "/genres")}
                  className="hover:text-amber-500 transition-colors"
                >
                  {t("genres")}
                </Link>
              </li>
              <li>
                <Link
                  href={getProtectedHref("/actors")}
                  onClick={(e) => handleProtectedClick(e, "/actors")}
                  className="hover:text-amber-500 transition-colors"
                >
                  {t("actors")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Links Column 2: Account */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-300">
              {t("account")}
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/login"
                  className="hover:text-amber-500 transition-colors"
                >
                  {t("signIn")}
                </Link>
              </li>
              <li>
                <Link
                  href="/register"
                  className="hover:text-amber-500 transition-colors"
                >
                  {t("register")}
                </Link>
              </li>
              <li>
                <Link
                  href={getProtectedHref("/profiles")}
                  onClick={(e) => handleProtectedClick(e, "/profiles")}
                  className="hover:text-amber-500 transition-colors"
                >
                  {t("profile")}
                </Link>
              </li>
              <li>
                <Link
                  href={getProtectedHref("/watchlist")}
                  onClick={(e) => handleProtectedClick(e, "/watchlist")}
                  className="hover:text-amber-500 transition-colors"
                >
                  {t("watchlist")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Links Column 3: More */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-300">
              {t("more")}
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href={getProtectedHref("/watchlist")}
                  onClick={(e) => handleProtectedClick(e, "/watchlist")}
                  className="hover:text-amber-500 transition-colors"
                >
                  {t("favorites")}
                </Link>
              </li>
              <li>
                <Link
                  href={getProtectedHref("/profiles")}
                  onClick={(e) => handleProtectedClick(e, "/profiles")}
                  className="hover:text-amber-500 transition-colors"
                >
                  {t("watchHistory")}
                </Link>
              </li>
              <li>
                <Link
                  href={getProtectedHref("/movies")}
                  onClick={(e) => handleProtectedClick(e, "/movies")}
                  className="hover:text-amber-500 transition-colors"
                >
                  {t("search")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-slate-200 dark:border-slate-800/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>{t("copyright")}</p>
          <p>{t("disclaimer")}</p>
        </div>
      </div>
    </footer>
  );
}
