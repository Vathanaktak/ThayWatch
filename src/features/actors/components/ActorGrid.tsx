"use client";

import { motion } from "framer-motion";
import { Users } from "lucide-react";
import { Actor } from "../types";
import { ActorCard } from "./ActorCard";
import { useTranslations } from "@/i18n/navigation";

interface ActorGridProps {
  actors: Actor[];
}

export function ActorGrid({ actors }: ActorGridProps) {
  const t = useTranslations("actors");

  if (actors.length === 0) {
    return (
      <div className="py-20 px-4 text-center border border-dashed rounded-3xl border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/30 flex flex-col items-center justify-center gap-3">
        <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500">
          <Users className="w-7 h-7" />
        </div>
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            {t("noActorsFound")}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {t("noActorsSubtitle")}
          </p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6"
    >
      {actors.map((actor) => (
        <ActorCard key={actor.id} actor={actor} />
      ))}
    </motion.div>
  );
}
