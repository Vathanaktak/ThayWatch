"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Play, Clock, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { GlowBadge } from "@/components/ui/GlowBadge";
import { getStoredUser } from "@/features/auth/hooks/useLogin";
import { Episode } from "../types";
import { useTranslations } from "@/i18n/navigation";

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
    <section id="episodes" className="py-6 space-y-6">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3"
      >
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <GlowBadge variant="amber">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>{t("episodesGuide")}</span>
            </GlowBadge>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {t("episodesSubtitle")}
          </p>
        </div>

        <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
          {t("showingEpisodes", { count: episodes.length })}
        </div>
      </motion.div>

      {/* Episode Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {episodes.map((ep, idx) => (
          <motion.div
            key={ep.id}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20px" }}
            transition={{ duration: 0.45, delay: idx * 0.08, ease: "easeOut" }}
            whileHover={{ y: -6 }}
            onClick={() => handlePlayEpisode(ep)}
            className="group relative rounded-2xl overflow-hidden bg-white/90 dark:bg-slate-900/60 border border-slate-200/90 dark:border-slate-800/80 hover:border-rose-500/60 dark:hover:border-rose-500/60 shadow-sm hover:shadow-xl hover:shadow-rose-500/10 transition-all duration-300 cursor-pointer flex flex-col"
          >
            {/* Thumbnail */}
            <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
              <Image
                src={ep.thumbnailUrl}
                alt={ep.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-rose-500/90 group-hover:bg-rose-500 text-white flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-all">
                  <Play className="w-4 h-4 fill-white ml-0.5" />
                </div>
              </div>

              {/* Episode Number Badge */}
              <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-slate-950/80 backdrop-blur-md border border-white/10 text-[10px] font-bold text-amber-300">
                EP {ep.episodeNumber}
              </div>

              {/* Duration Badge */}
              <div className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md bg-slate-950/80 backdrop-blur-md border border-white/10 text-[10px] font-medium text-slate-300 flex items-center gap-1">
                <Clock className="w-3 h-3 text-slate-400" />
                <span>{ep.duration}</span>
              </div>
            </div>

            {/* Info */}
            <div className="p-3.5 space-y-1.5 flex-1 flex flex-col justify-between">
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors line-clamp-1">
                  {ep.title}
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 mt-1 leading-relaxed">
                  {ep.overview}
                </p>
              </div>

              <div className="pt-2 flex items-center justify-between text-[11px] text-rose-600 dark:text-rose-400 font-semibold">
                <span>{t("watchEpisode")}</span>
                <Play className="w-3 h-3 fill-current" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
