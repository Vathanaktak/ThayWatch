"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { ActorSearch } from "@/features/actors/components/ActorSearch";
import { ActorGrid } from "@/features/actors/components/ActorGrid";
import { AddActorModal } from "@/features/actors/components/AddActorModal";
import { MOCK_ACTORS } from "@/features/actors/service";
import { Actor } from "@/features/actors/types";
import {
  getTranslatedActorName,
  getTranslatedNationality,
} from "@/features/actors/translateActor";
import { useMovieTitle } from "@/features/movies/translateMovie";
import { useTranslations } from "@/i18n/navigation";

export default function DirectoryPage() {
  const t = useTranslations("actors");
  const translateMovieTitle = useMovieTitle();
  const [actors, setActors] = useState<Actor[]>(MOCK_ACTORS);
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const query = searchQuery.toLowerCase();
  const filteredActors = actors.filter((actor) => {
    const localizedName = getTranslatedActorName(actor.name, t).toLowerCase();
    const localizedNat = getTranslatedNationality(
      actor.nationality,
      t,
    ).toLowerCase();
    const localizedKnownFor = translateMovieTitle(actor.knownFor).toLowerCase();
    return (
      actor.name.toLowerCase().includes(query) ||
      localizedName.includes(query) ||
      actor.nationality.toLowerCase().includes(query) ||
      localizedNat.includes(query) ||
      actor.knownFor.toLowerCase().includes(query) ||
      localizedKnownFor.includes(query)
    );
  });

  const handleAddActor = (newActor: Actor) => {
    setActors((prev) => [newActor, ...prev]);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0a0c] text-slate-900 dark:text-slate-100 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Header Bar */}
        <header className="flex items-center justify-between">
          <div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight">
              {t("title")}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              {t("subtitle")}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm transition-colors cursor-pointer shadow-md"
            >
              <Plus className="w-4 h-4" /> {t("addActor")}
            </button>
          </div>
        </header>

        {/* Search Control */}
        <div className="pt-1">
          <ActorSearch value={searchQuery} onChange={setSearchQuery} />
        </div>

        {/* Actor Grid Layout */}
        <main>
          <ActorGrid actors={filteredActors} />
        </main>

        {/* Add Actor Form Modal */}
        <AddActorModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onAddActor={handleAddActor}
        />
      </div>
    </div>
  );
}
