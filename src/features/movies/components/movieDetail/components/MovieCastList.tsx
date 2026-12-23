"use client";

import { motion } from "framer-motion";
import { CastMember } from "../types";
import { useActorName } from "@/features/actors/translateActor";

export function MovieCastList({ cast }: { cast: CastMember[] }) {
  const translateActorName = useActorName();
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
        <span className="w-1.5 h-5 bg-amber-500 rounded-full" /> Cast
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
        {cast.map((member, index) => (
          <motion.div
            key={member.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05, duration: 0.3 }}
            className="flex flex-col items-center p-3 rounded-2xl bg-white dark:bg-[#12151f]/80 border border-slate-200 dark:border-slate-800/80 shadow-xs hover:border-amber-500/50 transition-all text-center group"
          >
            <div className="w-20 h-20 rounded-2xl overflow-hidden mb-2 border border-slate-200 dark:border-slate-700 group-hover:scale-105 transition-transform">
              <img
                src={member.avatarUrl}
                alt={translateActorName(member.name)}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-xs font-bold text-slate-900 dark:text-white truncate w-full">
              {translateActorName(member.name)}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate w-full">
              {member.role}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}