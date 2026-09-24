"use client";

import { motion } from "framer-motion";
import { Actor } from "../types";
import { ActorCard } from "./ActorCard";

interface ActorGridProps {
  actors: Actor[];
}

export function ActorGrid({ actors }: ActorGridProps) {
  if (actors.length === 0) {
    return (
      <div className="py-20 text-center space-y-2">
        <p className="text-slate-400 text-sm">No actors match your search query.</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-5"
    >
      {actors.map((actor) => (
        <ActorCard key={actor.id} actor={actor} />
      ))}
    </motion.div>
  );
}