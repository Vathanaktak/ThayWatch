"use client";

import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { X } from "lucide-react";
import { ActorFormValues } from "../schema";
import { Actor } from "../types";
import { useTranslations } from "@/i18n/navigation";

interface AddActorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddActor: (actor: Actor) => void;
}

export function AddActorModal({
  isOpen,
  onClose,
  onAddActor,
}: AddActorModalProps) {
  const t = useTranslations("actors");

  const localizedActorSchema = useMemo(
    () =>
      z.object({
        name: z.string().min(2, t("actorNameError")),
        nationality: z.string().min(2, t("nationalityError")),
        knownFor: z.string().min(2, t("knownForError")),
        birthday: z.string().min(1, t("birthdayError")),
        biography: z.string().min(20, t("biographyError")),
        avatarUrl: z.string().url(t("avatarUrlError")),
      }),
    [t],
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ActorFormValues>({
    resolver: zodResolver(localizedActorSchema),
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
          <h2 className="text-lg font-serif font-bold text-slate-900 dark:text-white">
            {t("addNewActorTitle")}
          </h2>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4 text-xs sm:text-sm"
        >
          <div>
            <label className="block text-slate-600 dark:text-slate-400 mb-1">
              {t("actorNameLabel")}
            </label>
            <input
              {...register("name")}
              placeholder={t("actorNamePlaceholder")}
              className="w-full p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
            />
            {errors.name && (
              <p className="text-rose-500 text-[11px] mt-1">
                {errors.name.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-600 dark:text-slate-400 mb-1">
                {t("nationality")}
              </label>
              <input
                {...register("nationality")}
                placeholder={t("nationalityPlaceholder")}
                className="w-full p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
              />
              {errors.nationality && (
                <p className="text-rose-500 text-[11px] mt-1">
                  {errors.nationality.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-slate-600 dark:text-slate-400 mb-1">
                {t("birthday")}
              </label>
              <input
                {...register("birthday")}
                placeholder={t("birthdayPlaceholder")}
                className="w-full p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
              />
              {errors.birthday && (
                <p className="text-rose-500 text-[11px] mt-1">
                  {errors.birthday.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-slate-600 dark:text-slate-400 mb-1">
              {t("knownForFilmLabel")}
            </label>
            <input
              {...register("knownFor")}
              placeholder={t("knownForPlaceholder")}
              className="w-full p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
            />
            {errors.knownFor && (
              <p className="text-rose-500 text-[11px] mt-1">
                {errors.knownFor.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-slate-600 dark:text-slate-400 mb-1">
              {t("avatarUrlLabel")}
            </label>
            <input
              {...register("avatarUrl")}
              placeholder="https://images.unsplash.com/..."
              className="w-full p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
            />
            {errors.avatarUrl && (
              <p className="text-rose-500 text-[11px] mt-1">
                {errors.avatarUrl.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-slate-600 dark:text-slate-400 mb-1">
              {t("biography")}
            </label>
            <textarea
              {...register("biography")}
              rows={3}
              placeholder={t("biographyPlaceholder")}
              className="w-full p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white resize-none"
            />
            {errors.biography && (
              <p className="text-rose-500 text-[11px] mt-1">
                {errors.biography.message}
              </p>
            )}
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium"
            >
              {t("cancel")}
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold transition-colors"
            >
              {isSubmitting ? t("saving") : t("saveActor")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
