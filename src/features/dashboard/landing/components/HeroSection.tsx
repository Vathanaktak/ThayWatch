"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getStoredUser } from "@/features/auth/hooks/useLogin";
import { Play, Bookmark, Share2, Check, Star, Tv } from "lucide-react";
import { ShowDetails } from "../types";
import { useLocale, useTranslations } from "@/i18n/navigation";
import { useMovieTitle } from "@/features/movies/translateMovie";

interface HeroSectionProps {
  show: ShowDetails;
  onWatchNow?: () => void;
  onNextBanner?: () => void;
}

export function HeroSection({ show, onWatchNow }: HeroSectionProps) {
  const router = useRouter();
  const t = useTranslations("landing");
  const locale = useLocale();
  const translateTitle = useMovieTitle();
  const displayTitle = translateTitle(show.title);
  const secondarySubtitle =
    locale === "kh"
      ? show.koreanTitle?.includes("•")
        ? `${show.title} • ${show.koreanTitle.split("•").slice(1).join("•").trim()}`
        : show.title
      : show.koreanTitle;
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleWatchNow = () => {
    const user = getStoredUser();
    if (!user) {
      router.push("/login");
      return;
    }
    onWatchNow?.();
  };

  const handleWatchlistClick = () => {
    const user = getStoredUser();
    if (!user) {
      router.push("/login");
      return;
    }
    toggleWatchlist();
  };

  useEffect(() => {
    try {
      const raw = localStorage.getItem("ThayWatch_watchlist");
      const list: Array<{ id: string; title: string }> = raw
        ? JSON.parse(raw)
        : [];
      setIsBookmarked(
        list.some((item) => item.id === show.id || item.title === show.title),
      );
    } catch {
      setIsBookmarked(false);
    }
  }, [show.id, show.title]);

  const toggleWatchlist = () => {
    try {
      const raw = localStorage.getItem("ThayWatch_watchlist");
      const list: Array<{
        id: string;
        title: string;
        year?: number;
        rating?: number;
        genre?: string;
        posterUrl?: string;
        overview?: string;
      }> = raw ? JSON.parse(raw) : [];

      const exists = list.some(
        (item) => item.id === show.id || item.title === show.title,
      );

      let updated;
      if (exists) {
        updated = list.filter(
          (item) => item.id !== show.id && item.title !== show.title,
        );
        setIsBookmarked(false);
      } else {
        updated = [
          ...list,
          {
            id: show.id,
            title: show.title,
            year: show.year,
            rating: show.score || 8.7,
            genre: show.genres[0] || "Horror",
            posterUrl: show.heroImage,
            overview: show.synopsis,
          },
        ];
        setIsBookmarked(true);
      }

      localStorage.setItem("ThayWatch_watchlist", JSON.stringify(updated));
      window.dispatchEvent(new Event("storage"));
      window.dispatchEvent(new Event("ThayWatch-session-changed"));
    } catch (e) {
      console.error(e);
    }
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollToEpisodes = () => {
    document.getElementById("episodes")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative w-full rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900 text-white min-h-[420px] sm:min-h-[460px] flex items-end">
      {/* Background Image */}
      <Image
        src={show.heroImage}
        alt={displayTitle}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-70"
      />

      {/* Clean Readable Scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/65 to-slate-950/25" />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/70 to-transparent" />

      {/* Content */}
      <div className="relative z-10 p-6 sm:p-10 lg:p-12 max-w-2xl space-y-4">
        {/* Top Metadata Pills */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {show.network && (
            <span className="px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-500/30 text-amber-300 font-semibold">
              {show.network}
            </span>
          )}
          {show.subtitle && (
            <span className="px-2.5 py-1 rounded-lg bg-white/10 text-slate-200 font-medium">
              {show.subtitle}
            </span>
          )}
        </div>

        {/* Title & Subtitle */}
        <div className="space-y-1.5">
          <h1
            className={`text-3xl sm:text-5xl font-bold tracking-tight text-white ${
              locale === "kh" ? "leading-[1.4]" : "leading-tight"
            }`}
          >
            {displayTitle}
          </h1>
          {secondarySubtitle && (
            <p className="text-xs sm:text-sm text-slate-300 font-medium">
              {secondarySubtitle}
            </p>
          )}
        </div>

        {/* Rating, Year & Genres */}
        <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-300">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 font-bold">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            {show.score || 8.7}
          </span>
          <span className="px-2 py-0.5 rounded-md bg-white/10 text-slate-200">
            {show.rating}
          </span>
          <span>•</span>
          <span>{show.year}</span>
          <span>•</span>
          <span>{show.genres.slice(0, 3).join(", ")}</span>
        </div>

        {/* Synopsis */}
        <p className="text-xs sm:text-sm text-slate-300 line-clamp-3 leading-relaxed max-w-xl">
          {show.synopsis}
        </p>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={handleWatchNow}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm transition-colors cursor-pointer"
          >
            <Play className="w-4 h-4 fill-slate-950" />
            <span>{t("watchNow")}</span>
          </button>

          <button
            type="button"
            onClick={handleWatchlistClick}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
              isBookmarked
                ? "bg-amber-500/20 border-amber-500 text-amber-300"
                : "bg-white/10 hover:bg-white/15 text-white border-white/15"
            }`}
          >
            <Bookmark
              className={`w-4 h-4 ${isBookmarked ? "fill-amber-300" : ""}`}
            />
            <span>{isBookmarked ? t("inWatchlist") : t("watchlist")}</span>
          </button>

          <button
            type="button"
            onClick={scrollToEpisodes}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-white/15 bg-white/10 hover:bg-white/15 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            <Tv className="w-4 h-4" />
            <span>{t("episodes")}</span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            aria-label={t("share")}
            title={t("share")}
            className="p-2.5 rounded-xl border border-white/15 bg-white/10 hover:bg-white/15 text-slate-200 transition-colors cursor-pointer"
          >
            {copied ? (
              <Check className="w-4 h-4 text-emerald-400" />
            ) : (
              <Share2 className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
