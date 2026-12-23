"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Play, Star, ArrowRight } from "lucide-react";
import { getStoredUser } from "@/features/auth/hooks/useLogin";
import { FilmCarouselItem } from "../types";
import { useTranslations } from "@/i18n/navigation";
import { useMovieTitle } from "@/features/movies/translateMovie";

interface SelectedFilmsArcProps {
  films: FilmCarouselItem[];
  activeIndex?: number;
  onPrev?: () => void;
  onNext?: () => void;
  onSelectFilm?: (index: number) => void;
  onPlayFilm?: (film: FilmCarouselItem) => void;
}

export function SelectedFilmsArc({
  films,
  onPlayFilm,
}: SelectedFilmsArcProps) {
  const router = useRouter();
  const t = useTranslations("landing");
  const tHome = useTranslations("home");
  const translateTitle = useMovieTitle();

  const handlePlayFilm = (film: FilmCarouselItem) => {
    const user = getStoredUser();
    if (!user) {
      router.push("/login");
      return;
    }
    onPlayFilm?.(film);
  };

  return (
    <section className="space-y-4">
      {/* Section Header */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            {t("selectedSpotlight")}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {t("spotlightSubtitle")}
          </p>
        </div>

        <Link
          href="/movies"
          className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600 dark:text-amber-400 hover:text-amber-500 transition-colors shrink-0"
        >
          <span>{tHome("viewAll")}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Film Cards Grid */}
      {!films || films.length === 0 ? (
        <div className="py-12 px-4 text-center rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
          No matching films found. Try clearing your filter.
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {films.map((film) => {
            const displayTitle = translateTitle(film.title);
            return (
              <div
                key={film.id}
                onClick={() => handlePlayFilm(film)}
                className="group rounded-2xl overflow-hidden bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 hover:border-amber-500/50 transition-all cursor-pointer flex flex-col"
              >
                <div className="relative aspect-[2/3] w-full overflow-hidden bg-slate-900">
                  <Image
                    src={film.posterUrl}
                    alt={displayTitle}
                    fill
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />

                  {film.rating && (
                    <div className="absolute top-2.5 left-2.5 flex items-center gap-1 px-2 py-0.5 rounded-lg bg-slate-950/80 backdrop-blur-sm text-amber-400 text-xs font-bold">
                      <Star className="w-3 h-3 fill-amber-400" />
                      <span>{film.rating}</span>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-11 h-11 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shadow-lg">
                      <Play className="w-5 h-5 fill-slate-950 ml-0.5" />
                    </div>
                  </div>
                </div>

                <div className="p-3.5 space-y-1">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white truncate group-hover:text-amber-500 transition-colors">
                    {displayTitle}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    {film.year}
                    {film.genre ? ` • ${film.genre}` : ""}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
