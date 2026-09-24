"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { X } from "lucide-react";
import { actorSchema, ActorFormValues } from "../schema";
import { Actor } from "../types";

interface AddActorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddActor: (actor: Actor) => void;
}

export function AddActorModal({ isOpen, onClose, onAddActor }: AddActorModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ActorFormValues>({
    resolver: zodResolver(actorSchema),
    defaultValues: {
      name: "",
      nationality: "",
      knownFor: "",
      birthday: "",
      biography: "",
      avatarUrl: "",
    },
  });

  if (!isOpen) return null;

  const onSubmit = (data: ActorFormValues) => {
    const newActor: Actor = {
      id: data.name.toLowerCase().replace(/\s+/g, "-"),
      ...data,
      backdropUrl: data.avatarUrl,
      filmography: [],
    };
    onAddActor(newActor);
    reset();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs">
      <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#11131a] border border-slate-200 dark:border-slate-800 p-6 shadow-2xl relative space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
          <h2 className="text-lg font-serif font-bold text-slate-900 dark:text-white">Add New Actor</h2>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-xs sm:text-sm">
          <div>
            <label className="block text-slate-600 dark:text-slate-400 mb-1">Actor Name</label>
            <input
              {...register("name")}
              placeholder="e.g. Elena Voss"
              className="w-full p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
            />
            {errors.name && <p className="text-rose-500 text-[11px] mt-1">{errors.name.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-600 dark:text-slate-400 mb-1">Nationality</label>
              <input
                {...register("nationality")}
                placeholder="e.g. German"
                className="w-full p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
              />
              {errors.nationality && <p className="text-rose-500 text-[11px] mt-1">{errors.nationality.message}</p>}
            </div>

            <div>
              <label className="block text-slate-600 dark:text-slate-400 mb-1">Birthday</label>
              <input
                {...register("birthday")}
                placeholder="e.g. July 28, 1989"
                className="w-full p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
              />
              {errors.birthday && <p className="text-rose-500 text-[11px] mt-1">{errors.birthday.message}</p>}
            </div>
          </div>

          <div>
            <label className="block text-slate-600 dark:text-slate-400 mb-1">Known For (Key Film)</label>
            <input
              {...register("knownFor")}
              placeholder="e.g. Shadow Protocol"
              className="w-full p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
            />
            {errors.knownFor && <p className="text-rose-500 text-[11px] mt-1">{errors.knownFor.message}</p>}
          </div>

          <div>
            <label className="block text-slate-600 dark:text-slate-400 mb-1">Avatar Image URL</label>
            <input
              {...register("avatarUrl")}
              placeholder="https://images.unsplash.com/..."
              className="w-full p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
            />
            {errors.avatarUrl && <p className="text-rose-500 text-[11px] mt-1">{errors.avatarUrl.message}</p>}
          </div>

          <div>
            <label className="block text-slate-600 dark:text-slate-400 mb-1">Biography</label>
            <textarea
              {...register("biography")}
              rows={3}
              placeholder="Enter detailed actor biography..."
              className="w-full p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white resize-none"
            />
            {errors.biography && <p className="text-rose-500 text-[11px] mt-1">{errors.biography.message}</p>}
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold transition-colors"
            >
              {isSubmitting ? "Saving..." : "Save Actor"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}