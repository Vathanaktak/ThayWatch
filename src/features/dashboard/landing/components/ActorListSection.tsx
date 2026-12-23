"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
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
    <section id="actors" className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            {t("featuredCast")}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {t("castSubtitle")}
          </p>
        </div>

        <Link
          href={actorsDestination}
          onClick={handleActorsClick}
          className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600 dark:text-amber-400 hover:text-amber-500 transition-colors shrink-0"
        >
          <span>{t("viewAllActors")}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {actors.map((actor, idx) => (
          <ActorCard key={actor.id} actor={actor} index={idx} />
        ))}
      </div>
    </section>
  );
}
