"use client";

import { use } from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, Globe, Star } from "lucide-react";
import { MOCK_ACTORS } from "@/features/actors/service";
import {
  getTranslatedActorName,
  getTranslatedNationality,
} from "@/features/actors/translateActor";
import { useMovieTitle } from "@/features/movies/translateMovie";
import { useTranslations } from "@/i18n/navigation";

export default function ActorDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const t = useTranslations("actors");
  const actor = MOCK_ACTORS.find((a) => a.id === id) || MOCK_ACTORS[0];
  const localizedName = getTranslatedActorName(actor.name, t);
  const localizedNationality = getTranslatedNationality(actor.nationality, t);
  const translateMovieTitle = useMovieTitle();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0a0c] text-slate-900 dark:text-slate-100 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {/* Back Link */}
        <div>
          <Link
            href="/actors"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-amber-500 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> {t("allActors")}
          </Link>
        </div>

        {/* Hero Section Header (Image + Metadata) */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end gap-6 sm:gap-8">
          <div className="w-36 h-48 sm:w-44 sm:h-56 rounded-2xl overflow-hidden border-2 border-slate-200 dark:border-slate-800/80 shadow-2xl shrink-0 bg-slate-900">
            <img
              src={actor.avatarUrl}
              alt={localizedName}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-3">
            <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
              {localizedName}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-amber-500" /> {actor.birthday}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Globe className="w-4 h-4 text-amber-500" />{" "}
                {localizedNationality}
              </span>
            </div>
          </div>
        </div>

        {/* Two-Column Main Content (Biography + Details Side Card) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Biography Column */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-lg font-serif font-bold border-l-2 border-amber-500 pl-3 text-slate-900 dark:text-white">
              {t("biography")}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {actor.biography}
            </p>
          </div>

          {/* Details Card Column */}
          <div className="p-6 rounded-2xl bg-white dark:bg-[#0d0e14] border border-slate-200 dark:border-slate-800/80 shadow-lg space-y-4 h-fit">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {t("details")}
            </h3>

            <div className="space-y-3 text-xs sm:text-sm">
              <div>
                <span className="block text-[11px] uppercase tracking-wider text-slate-400">
                  {t("birthday")}
                </span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {actor.birthday}
                </span>
              </div>
              <div>
                <span className="block text-[11px] uppercase tracking-wider text-slate-400">
                  {t("nationality")}
                </span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {localizedNationality}
                </span>
              </div>
              <div>
                <span className="block text-[11px] uppercase tracking-wider text-slate-400">
                  {t("knownFor")}
                </span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {translateMovieTitle(actor.knownFor)}
                  {actor.additionalFilms
                    ? `, ${actor.additionalFilms.map(translateMovieTitle).join(", ")}`
                    : ""}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Filmography Section */}
        <div className="space-y-6">
          <h2 className="text-lg font-serif font-bold border-l-2 border-amber-500 pl-3 text-slate-900 dark:text-white">
            {t("filmography")}
          </h2>

          {actor.filmography.length === 0 ? (
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 py-6">
              {t("noFilmographyYet")}
            </p>
          ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {actor.filmography.map((film) => (
              <div
                key={film.id}
                className="group rounded-2xl overflow-hidden bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800"
              >
                <div className="aspect-[2/3] w-full relative overflow-hidden bg-slate-900">
                  <img
                    src={film.posterUrl}
                    alt={translateMovieTitle(film.title)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/80 text-amber-400 text-[11px] font-bold backdrop-blur-xs">
                    <Star className="w-3 h-3 fill-amber-400" />
                    {film.rating}
                  </div>
                </div>

                <div className="p-3">
                  <h3 className="text-xs font-bold text-slate-900 dark:text-white truncate group-hover:text-amber-500 transition-colors">
                    {translateMovieTitle(film.title)}
                  </h3>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                    {film.year}
                  </p>
                </div>
              </div>
            ))}
          </div>
          )}
        </div>
      </div>
    </div>
  );
}
