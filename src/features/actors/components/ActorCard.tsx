"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Globe, Film, ChevronRight, Star, Sparkles } from "lucide-react";
import { Actor } from "../types";

interface ActorCardProps {
  actor: Actor;
}

export function ActorCard({ actor }: ActorCardProps) {
  const filmCount = (actor.filmography?.length || 0) + (actor.additionalFilms?.length || 0) || 1;

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl bg-white dark:bg-[#0c0d13] border border-slate-200/90 dark:border-slate-800/80 shadow-md hover:shadow-2xl hover:shadow-amber-500/15 hover:border-amber-500/40 dark:hover:border-amber-500/30 transition-all duration-300 select-none"
    >
      <Link href={`/actors/${actor.id}`} className="block flex-1 flex flex-col">
        {/* Aspect Ratio Photo Container */}
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-slate-900">
          <img
            src={actor.avatarUrl}
            alt={actor.name}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110 group-hover:brightness-95"
            loading="lazy"
          />

          {/* Top Badges */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
            <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-950/75 text-slate-200 text-[11px] font-semibold backdrop-blur-md border border-white/10 shadow-sm">
              <Globe className="w-3 h-3 text-amber-400" />
              <span>{actor.nationality}</span>
            </span>

            <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/90 text-slate-950 text-[11px] font-bold shadow-md shadow-amber-500/20">
              <Film className="w-3 h-3 fill-slate-950" />
              <span>{filmCount} {filmCount === 1 ? "Film" : "Films"}</span>
            </span>
          </div>

          {/* Hover Overlay with Slide-up Action */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 z-10">
            <div className="transform translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 space-y-2">
              <div className="flex items-center gap-1.5 text-xs text-amber-400 font-semibold">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                <span>Known for &ldquo;{actor.knownFor}&rdquo;</span>
              </div>

              <div className="w-full py-2 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-amber-500/30 transition-transform active:scale-95">
                <span>View Filmography</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        </div>

        {/* Text Details Area */}
        <div className="p-4 space-y-1 bg-white dark:bg-[#0c0d13] flex-1 flex flex-col justify-between border-t border-slate-100 dark:border-slate-800/60">
          <div>
            <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white group-hover:text-amber-500 dark:group-hover:text-amber-400 transition-colors">
              {actor.name}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
              Starred in <span className="font-semibold text-slate-700 dark:text-slate-300">{actor.knownFor}</span>
            </p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}