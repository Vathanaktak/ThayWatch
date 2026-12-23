"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getStoredUser, type DemoAccount } from "@/features/auth/hooks/useLogin";
import { useActorName } from "@/features/actors/translateActor";
import { Actor } from "../types";

export function ActorCard({
  actor,
}: {
  actor: Actor;
  index?: number;
}) {
  const router = useRouter();
  const translateActorName = useActorName();
  const localizedName = translateActorName(actor.name);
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
      router.push(
        `/login?redirect=${encodeURIComponent(`/actors/${actor.id}`)}`,
      );
    }
  };

  const destination = user
    ? `/actors/${actor.id}`
    : `/login?redirect=${encodeURIComponent(`/actors/${actor.id}`)}`;

  return (
    <Link
      href={destination}
      onClick={handleClick}
      className="group block rounded-2xl overflow-hidden bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 hover:border-amber-500/50 transition-all"
    >
      <div className="relative w-full aspect-[4/5] overflow-hidden bg-slate-100 dark:bg-slate-900">
        <Image
          src={actor.imageUrl}
          alt={localizedName}
          fill
          sizes="(max-width: 640px) 50vw, 25vw"
          className="object-cover object-top group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="p-3.5 space-y-0.5">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white truncate group-hover:text-amber-500 transition-colors">
          {localizedName}
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
          {actor.character}
          {actor.role ? ` • ${actor.role}` : ""}
        </p>
      </div>
    </Link>
  );
}
