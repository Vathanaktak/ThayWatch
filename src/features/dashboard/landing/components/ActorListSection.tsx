"use client";

import Link from "next/link";
import { ArrowUpRight, Users } from "lucide-react";
import { motion } from "framer-motion";
import { GlowBadge } from "@/components/ui/GlowBadge";
import { ActorCard } from "./ActorCard";
import { Actor } from "../types";

export function ActorListSection({ actors }: { actors: Actor[] }) {
  return (
    <section id="actors" className="py-6 space-y-6">
      {/* Header bar with neon badge */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Link href="/actors" className="group/badge">
              <GlowBadge
                variant="primary"
                className="cursor-pointer group-hover/badge:brightness-110"
              >
                <Users className="w-3.5 h-3.5 text-rose-500" />
                <span>Featured Cast</span>
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </GlowBadge>
            </Link>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Meet the dynamic cast and rising stars leading the action
          </p>
        </div>

        {/* View All Actors Link */}
        <div className="flex items-center gap-3">
          <Link
            href="/actors"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 dark:text-rose-400 hover:text-rose-500 transition-colors"
          >
            <span>View All Actors</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </motion.div>

      {/* Responsive Grid: 1 col on mobile, 2 col on sm, 4 col on lg */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {actors.map((actor, idx) => (
          <ActorCard key={actor.id} actor={actor} index={idx} />
        ))}
      </div>
    </section>
  );
}