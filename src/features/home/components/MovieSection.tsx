"use client";

import Link from "next/link";
import { Movie } from "@/features/home/type";
import { MovieCard } from "./MovieCard";
import { useTranslations } from "@/i18n/navigation";

interface SectionProps {
  title: string;
  movies: Movie[];
  showSoonBadge?: boolean;
}

export function MovieSection({
  title,
  movies,
  showSoonBadge = false,
}: SectionProps) {
  const t = useTranslations("home");

  return (
    <section className="space-y-4">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
          {title}
        </h2>

        <Link
          href="/movies"
          className="text-xs font-semibold text-amber-600 dark:text-amber-400 hover:text-amber-500 transition-colors"
        >
          {t("viewAll")}
        </Link>
      </div>

      {/* Clean Responsive Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-4">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            className="w-full"
            showSoonBadge={showSoonBadge}
          />
        ))}
      </div>
    </section>
  );
}
