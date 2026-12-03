"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { getStoredUser } from "@/features/auth/hooks/useLogin";
import {
  Play,
  Bookmark,
  Share2,
  Check,
  Star,
  Sparkles,
  ChevronRight,
  Tv,
} from "lucide-react";
import { GlowBadge } from "@/components/ui/GlowBadge";
import { ShowDetails } from "../types";
import { useTranslations } from "@/i18n/navigation";

interface HeroSectionProps {
  show: ShowDetails;
  onWatchNow?: () => void;
  onNextBanner?: () => void;
}

export function HeroSection({
  show,
  onWatchNow,
  onNextBanner,
}: HeroSectionProps) {
  const router = useRouter();
  const t = useTranslations("landing");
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
            rating: show.score || 9.4,
            genre: show.genres[0] || "Action",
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
    const el = document.getElementById("episodes");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full rounded-3xl overflow-hidden border border-slate-200/90 dark:border-rose-500/25 bg-gradient-to-br from-slate-900 via-[#140810] to-[#070205] text-white shadow-xl shadow-rose-950/10 dark:shadow-[0_0_50px_rgba(255,0,85,0.18)] transition-all duration-300"
    >
      {/* Background radial atmosphere */}
      <div className="absolute inset-0 bg-radial from-rose-500/25 via-rose-900/10 to-transparent pointer-events-none -top-24 left-1/4 w-[700px] h-[550px] blur-3xl opacity-70" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Hero Character Right Graphic */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92, x: 40 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
        className="absolute right-0 top-0 bottom-0 w-full md:w-3/5 lg:w-1/2 pointer-events-none flex items-center justify-end overflow-hidden"
      >
        <div className="relative w-full h-full min-h-[460px]">
          <Image
            src={show.heroImage}
            alt={show.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center mask-[radial-gradient(ellipse_at_center,black_60%,transparent_95%)] opacity-85 transition-transform duration-700 hover:scale-105"
          />
          {/* Animated Crimson ambient glow on punch */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.35, 0.55, 0.35],
            }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-1/2 right-10 w-52 h-52 rounded-full bg-rose-500/40 blur-3xl"
          />
        </div>
      </motion.div>

      {/* Dark gradient scrim on left to ensure maximum readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0d0408]/95 via-[#0d0408]/80 to-transparent sm:w-3/4 z-0 pointer-events-none" />

      {/* Left Content Column */}
      <div className="relative z-10 p-6 sm:p-10 lg:p-12 max-w-2xl space-y-5">
        {/* Top Badges */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap items-center gap-2.5"
        >
          <GlowBadge variant="primary">
            <Sparkles className="w-3 h-3 text-rose-400" />
            <span>{show.network || "TVING EXCLUSIVE"}</span>
          </GlowBadge>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[10px] font-bold tracking-wider uppercase">
            ⚡ {show.subtitle || "Action / Webtoon Adaptation"}
          </span>

          {show.status && (
            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-slate-300/80 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {show.status}
            </span>
          )}
        </motion.div>

        {/* Stylized Drama Title */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2, ease: "easeOut" }}
          className="space-y-1.5"
        >
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black italic tracking-tighter uppercase drop-shadow-[0_5px_25px_rgba(0,0,0,0.85)] leading-[0.92] select-none text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-rose-200">
            {show.title.includes(" ") ? (
              <>
                {show.title.split(" ")[0]}
                <br />
                {show.title.split(" ").slice(1).join(" ")}
              </>
            ) : (
              show.title
            )}
          </h1>

          {show.koreanTitle && (
            <p className="text-xs sm:text-sm text-rose-300/90 font-medium tracking-wide">
              {show.koreanTitle}
            </p>
          )}
        </motion.div>

        {/* Metadata Pill Row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3 }}
          className="flex flex-wrap items-center gap-2 sm:gap-2.5 text-xs font-semibold text-slate-300"
        >
          <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-amber-500/20 border border-amber-500/40 text-amber-300 font-bold">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{show.score || 9.4}</span>
          </div>

          <span className="px-2 py-0.5 rounded-md bg-white/10 border border-white/15 text-slate-200">
            {show.rating}
          </span>

          <span className="text-slate-500">•</span>
          <span>{show.year}</span>
          <span className="text-slate-500">•</span>
          <span>
            {show.episodes} {t("episodes")}
          </span>

          <span className="text-slate-500 hidden sm:inline">•</span>
          <div className="hidden sm:flex items-center gap-1.5 flex-wrap">
            {show.genres.map((genre) => (
              <span
                key={genre}
                className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[11px] text-slate-300"
              >
                {genre}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Synopsis Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.4 }}
          className="text-xs sm:text-sm text-slate-300/90 line-clamp-3 leading-relaxed max-w-xl"
        >
          {show.synopsis}
        </motion.p>

        {/* Action Controls */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.48 }}
          className="flex flex-wrap items-center gap-3 pt-2"
        >
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={handleWatchNow}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-rose-600 via-rose-500 to-amber-500 hover:from-rose-500 hover:to-amber-400 text-white font-extrabold text-xs uppercase tracking-wider transition-all duration-300 shadow-[0_0_30px_rgba(244,63,94,0.55)] cursor-pointer"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>{t("watchNow")}</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={handleWatchlistClick}
            className={`flex items-center gap-2 px-4 py-3 rounded-full text-xs font-bold uppercase tracking-wider border transition-all cursor-pointer ${
              isBookmarked
                ? "bg-amber-500 text-slate-950 border-amber-500 shadow-md shadow-amber-500/25"
                : "bg-black/60 hover:bg-black/80 text-white border-white/20 hover:border-amber-400"
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? "fill-current" : ""}`} />
            <span>{isBookmarked ? t("inWatchlist") : t("watchlist")}</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={scrollToEpisodes}
            className="flex items-center gap-1.5 px-4 py-3 rounded-full border border-white/20 bg-black/60 text-white hover:border-rose-500 hover:text-rose-400 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
          >
            <Tv className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t("episodes")}</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            type="button"
            onClick={handleShare}
            aria-label={t("share")}
            className="p-3 rounded-full border border-white/20 bg-black/60 text-slate-300 hover:text-white hover:border-white/40 transition-all cursor-pointer"
            title={t("share")}
          >
            {copied ? (
              <Check className="w-4 h-4 text-emerald-400" />
            ) : (
              <Share2 className="w-4 h-4" />
            )}
          </motion.button>
        </motion.div>
      </div>

      {/* Floating Right Pagination Arrow Indicator */}
      {onNextBanner && (
        <div className="absolute right-4 top-1/2 -translate-y-1/2 hidden lg:flex items-center justify-center z-20">
          <motion.button
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            type="button"
            onClick={onNextBanner}
            aria-label="Next featured banner"
            className="w-10 h-10 rounded-full bg-rose-500/80 hover:bg-rose-500 text-white flex items-center justify-center shadow-lg shadow-rose-500/40 transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </motion.button>
        </div>
      )}
    </motion.section>
  );
}
