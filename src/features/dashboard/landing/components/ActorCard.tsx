"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { getStoredUser, type DemoAccount } from "@/features/auth/hooks/useLogin";
import { Actor } from "../types";

export function ActorCard({
  actor,
  index = 0,
}: {
  actor: Actor;
  index?: number;
}) {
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

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!user) {
      e.preventDefault();
      router.push(`/login?redirect=${encodeURIComponent(`/actors/${actor.id}`)}`);
    }
  };

  const destination = user
    ? `/actors/${actor.id}`
    : `/login?redirect=${encodeURIComponent(`/actors/${actor.id}`)}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
      whileHover={{ y: -6 }}
    >
      <Link
        href={destination}
        onClick={handleClick}
        className="block relative group rounded-3xl p-1 bg-gradient-to-b from-rose-500/25 via-amber-500/5 to-transparent dark:from-rose-500/35 dark:via-rose-950/20 dark:to-transparent border border-slate-200/90 dark:border-rose-500/30 hover:border-rose-500/80 dark:hover:border-rose-500 transition-all duration-300 shadow-md shadow-slate-200/60 hover:shadow-xl hover:shadow-rose-500/15 dark:shadow-[0_8px_30px_rgba(0,0,0,0.5)] cursor-pointer"
      >
      <div className="rounded-[22px] overflow-hidden bg-white/95 dark:bg-[#12080d]/95 backdrop-blur-md p-3.5 space-y-3 transition-colors">
        {/* Headshot container with rounded frame */}
        <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-950/80 border border-slate-200/80 dark:border-white/10">
          <Image
            src={actor.imageUrl}
            alt={actor.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />

          {/* Quick Tag Badge */}
          {actor.role && (
            <div className="absolute top-2.5 left-2.5 z-10 px-2 py-0.5 rounded-full bg-slate-900/80 backdrop-blur-md border border-white/15 text-[10px] font-bold text-rose-300 uppercase tracking-wider">
              {actor.role}
            </div>
          )}

          {/* Hover View Profile Pill */}
          <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-rose-500 text-white text-xs font-bold shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform">
              <span>View Profile</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

        {/* Name and Role text */}
        <div className="text-left space-y-1 px-1 pb-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white tracking-wide truncate group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
              {actor.name}
            </h3>
            <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-rose-500 transition-colors shrink-0" />
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-400 truncate font-medium">
            as <span className="text-rose-600 dark:text-rose-300 font-semibold">{actor.character}</span>
          </p>

          {actor.characterBio && (
            <p className="text-[11px] text-slate-500 dark:text-slate-500 line-clamp-2 leading-relaxed pt-0.5">
              {actor.characterBio}
            </p>
          )}
        </div>
      </div>
    </Link>
    </motion.div>
  );
}