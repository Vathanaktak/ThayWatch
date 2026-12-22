"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Users } from "lucide-react";
import { motion } from "framer-motion";
import { GlowBadge } from "@/components/ui/GlowBadge";
import {
  getStoredUser,
  type DemoAccount,
} from "@/features/auth/hooks/useLogin";
import { ActorCard } from "./ActorCard";
import { Actor } from "../types";
import { useTranslations } from "@/i18n/navigation";

export function ActorListSection({ actors }: { actors: Actor[] }) {
  const t = useTranslations("landing");
  const router = useRouter();
  const [user, setUser] = useState<DemoAccount | null>(null);

  useEffect(() => {
    setUser(getStoredUser());
    const syncUser = () => setUser(getStoredUser());
    window.addEventListener("storage", syncUser);
    window.addEventListener("ThayWatch-session-changed", syncUser);
    return () => {
      window.removeEventListener("storage", syncUser);
      window.removeEventListener("ThayWatch-session-changed", syncUser);
    };
  }, []);

  const actorsDestination = user
    ? "/actors"
    : `/login?redirect=${encodeURIComponent("/actors")}`;

  const handleActorsClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const activeUser = user ?? getStoredUser();
    if (!activeUser) {
      e.preventDefault();
      router.push(`/login?redirect=${encodeURIComponent("/actors")}`);
    }
  };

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
            <Link
              href={actorsDestination}
              onClick={handleActorsClick}
              className="group/badge"
            >
              <GlowBadge
                variant="primary"
                className="cursor-pointer group-hover/badge:brightness-110"
              >
                <Users className="w-3.5 h-3.5 text-rose-500" />
                <span>{t("featuredCast")}</span>
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </GlowBadge>
            </Link>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {t("castSubtitle")}
          </p>
        </div>

        {/* View All Actors Link */}
        <div className="flex items-center gap-3">
          <Link
            href={actorsDestination}
            onClick={handleActorsClick}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 dark:text-rose-400 hover:text-rose-500 transition-colors"
          >
            <span>{t("viewAllActors")}</span>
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
