"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Actor } from "../types";

interface ActorCardProps {
  actor: Actor;
}

export function ActorCard({ actor }: ActorCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-white dark:bg-[#0c0d12] border border-slate-200 dark:border-slate-800/80 shadow-md hover:shadow-xl transition-all duration-300"
    >
      <Link href={`/actors/${actor.id}`} className="block flex-1">
        {/* Aspect ratio framed image matching design screenshot */}
        <div className="aspect-[4/5] w-full overflow-hidden bg-slate-900">
          <img
            src={actor.avatarUrl}
            alt={actor.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          />
        </div>

        {/* Text Details Area */}
        <div className="p-4 text-center space-y-1 bg-slate-50/50 dark:bg-[#0c0d12]">
          <h3 className="font-serif font-bold text-sm sm:text-base text-slate-900 dark:text-white group-hover:text-amber-500 dark:group-hover:text-amber-400 transition-colors">
            {actor.name}
          </h3>
          <p className="text-[11px] sm:text-xs font-medium text-slate-500 dark:text-slate-400">
            {actor.nationality}
          </p>
          <p className="text-[11px] sm:text-xs font-normal text-slate-400 dark:text-slate-500 truncate">
            {actor.knownFor}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}