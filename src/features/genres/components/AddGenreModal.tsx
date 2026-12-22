"use client";

import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { AddGenreFormData } from "../schema";
import { useTranslations } from "@/i18n/navigation";

interface AddGenreModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddGenre: (data: AddGenreFormData) => void;
}

export function AddGenreModal({
  isOpen,
  onClose,
  onAddGenre,
}: AddGenreModalProps) {
  const t = useTranslations("genres");

  const localizedSchema = useMemo(
    () =>
      z.object({
        title: z.string().min(2, t("genreNameMinError")),
        icon: z.string().min(1, t("iconRequiredError")),
        badgeColor: z.enum([
          "red",
          "amber",
          "emerald",
          "sky",
          "purple",
          "rose",
        ]),
      }),
    [t],
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AddGenreFormData>({
    resolver: zodResolver(localizedSchema),
    defaultValues: {
      title: "",
      icon: "🎬",
      badgeColor: "amber",
    },
  });

  const onSubmit = (data: AddGenreFormData) => {
    onAddGenre(data);
    reset();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-md rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-2xl text-slate-900 dark:text-slate-100"
        >
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4 mb-4">
            <h2 className="text-lg font-serif font-bold">
              {t("addNewGenreTitle")}
            </h2>
            <button
              onClick={onClose}
              className="p-1 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                {t("genreNameLabel")}
              </label>
              <input
                {...register("title")}
                type="text"
                placeholder={t("genreNamePlaceholder")}
                className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-amber-500"
              />
              {errors.title && (
                <p className="text-xs text-rose-500 mt-1">
                  {errors.title.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                {t("iconLabel")}
              </label>
              <input
                {...register("icon")}
                type="text"
                placeholder={t("iconPlaceholder")}
                className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-amber-500"
              />
              {errors.icon && (
                <p className="text-xs text-rose-500 mt-1">
                  {errors.icon.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                {t("badgeColorLabel")}
              </label>
              <select
                {...register("badgeColor")}
                className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-amber-500"
              >
                <option value="amber">{t("colorAmber")}</option>
                <option value="red">{t("colorRed")}</option>
                <option value="emerald">{t("colorEmerald")}</option>
                <option value="sky">{t("colorSky")}</option>
                <option value="purple">{t("colorPurple")}</option>
                <option value="rose">{t("colorRose")}</option>
              </select>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              >
                {t("cancel")}
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-xs transition-colors"
              >
                {t("saveGenre")}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
