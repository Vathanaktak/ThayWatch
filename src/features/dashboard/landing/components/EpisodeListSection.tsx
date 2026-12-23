"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Play, Clock } from "lucide-react";
import { getStoredUser } from "@/features/auth/hooks/useLogin";
import { Episode } from "../types";
import { useTranslations } from "@/i18n/navigation";
import { useMovieTitle } from "@/features/movies/translateMovie";

interface EpisodeListSectionProps {
  episodes?: Episode[];
  onPlayEpisode?: (episode: Episode) => void;
}

export function EpisodeListSection({
  episodes,
  onPlayEpisode,
}: EpisodeListSectionProps) {
  const router = useRouter();
  const t = useTranslations("landing");
  const translateTitle = useMovieTitle();

  if (!episodes || episodes.length === 0) return null;

  const handlePlayEpisode = (episode: Episode) => {
    const user = getStoredUser();
    if (!user) {
      router.push("/login");
      return;
    }
    onPlayEpisode?.(episode);
  };

  return (
    <section id="episodes" className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            {t("episodesGuide")}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {t("episodesSubtitle")}
          </p>
        </div>

        <span className="text-xs font-medium text-slate-500 dark:text-slate-400 shrink-0">
          {t("showingEpisodes", { count: episodes.length })}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {episodes.map((ep) => {
          const displayTitle = translateTitle(ep.title);
          return (
            <div
              key={ep.id}
              onClick={() => handlePlayEpisode(ep)}
              className="group rounded-2xl overflow-hidden bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 hover:border-amber-500/50 transition-all cursor-pointer flex flex-col"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
                <Image
                  src={ep.thumbnailUrl}
                  alt={displayTitle}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/35 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shadow-md">
                    <Play className="w-4 h-4 fill-slate-950 ml-0.5" />
                  </div>
                </div>

                <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-slate-950/80 text-[10px] font-bold text-amber-400">
                  #{ep.episodeNumber}
                </span>

                <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md bg-slate-950/80 text-[10px] font-medium text-slate-200 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {ep.duration}
                </span>
              </div>

              <div className="p-3.5 space-y-1 flex-1">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-amber-500 transition-colors line-clamp-1">
                  {displayTitle}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                  {ep.overview}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
