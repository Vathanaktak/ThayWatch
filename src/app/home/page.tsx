"use client";

import { HeroBanner } from "@/features/home/components/HeroBanner";
import { TrendingSection } from "@/features/home/components/TrendingSection";
import {
  FEATURED_HERO_MOVIES,
  TRENDING_MOVIES,
  TOP_RATED_MOVIES,
  COMING_SOON_MOVIES,
} from "@/features/home/mock-up";
import { MovieSection } from "@/features/home/components/MovieSection";
import { useTranslations } from "@/i18n/navigation";

export default function HomePage() {
  const t = useTranslations("home");

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0a0c] text-slate-900 dark:text-slate-100 transition-colors">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        <HeroBanner movies={FEATURED_HERO_MOVIES} />
        <TrendingSection movies={TRENDING_MOVIES} />
        <MovieSection title={t("topRated")} movies={TOP_RATED_MOVIES} />
        <MovieSection
          title={t("comingSoon")}
          movies={COMING_SOON_MOVIES}
          showSoonBadge
        />
      </main>
    </div>
  );
}
