"use client";

import Link from "next/link";
import { Globe } from "lucide-react";
import { Actor } from "../types";
import {
  getTranslatedActorName,
  getTranslatedNationality,
} from "../translateActor";
import { useMovieTitle } from "@/features/movies/translateMovie";
import { useTranslations } from "@/i18n/navigation";

interface ActorCardProps {
  actor: Actor;
}

export function ActorCard({ actor }: ActorCardProps) {
  const t = useTranslations("actors");
  const localizedNationality = getTranslatedNationality(actor.nationality, t);
  const localizedName = getTranslatedActorName(actor.name, t);
  const translateMovieTitle = useMovieTitle();
  const localizedKnownFor = translateMovieTitle(actor.knownFor);

  return (
    <Link
      href={`/actors/${actor.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 hover:border-amber-500/50 transition-all select-none"
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
        <img
          src={actor.avatarUrl}
          alt={localizedName}
          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />

        <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-slate-950/80 text-slate-200 text-[11px] font-medium">
          <Globe className="w-3 h-3 text-amber-400 shrink-0" />
          <span className="truncate">{localizedNationality}</span>
        </span>
      </div>

      <div className="p-3.5 space-y-0.5">
        <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white group-hover:text-amber-500 transition-colors truncate">
          {localizedName}
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
          {t("starredIn")}{" "}
          <span className="font-medium text-slate-700 dark:text-slate-300">
            {localizedKnownFor}
          </span>
        </p>
      </div>
    </Link>
  );
}
