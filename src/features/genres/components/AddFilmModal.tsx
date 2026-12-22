"use client";

import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Film } from "../types";
import { useTranslations } from "@/i18n/navigation";

interface AddFilmFormData {
  title: string;
  year: number;
  rating: number;
  posterUrl: string;
}

interface AddFilmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddFilm: (film: Film) => void;
}

export function AddFilmModal({
  isOpen,
  onClose,
  onAddFilm,
}: AddFilmModalProps) {
  const t = useTranslations("genres");

  const addFilmSchema = useMemo(
    () =>
      z.object({
        title: z.string().min(1, t("movieTitleRequiredError")),
        year: z
          .number()
          .min(1888, t("yearInvalidError"))
          .max(new Date().getFullYear() + 5, t("yearInvalidError")),
        rating: z
          .number()
          .min(0, t("ratingRangeError"))
          .max(10, t("ratingRangeError")),
        posterUrl: z.string().min(1, t("posterUrlError")),
      }),
    [t],
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AddFilmFormData>({
    resolver: zodResolver(addFilmSchema),
    defaultValues: {
      title: "",
      year: new Date().getFullYear(),
      rating: 8.0,
      posterUrl: "/movie-pic/Crofilm.jpg",
    },
  });

  const onSubmit = (data: AddFilmFormData) => {
    onAddFilm({
      id: Date.now().toString(),
      ...data,
    });
    reset();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-md rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-2xl text-slate-900 dark:text-slate-100"
        >
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4 mb-4">
            <h3 className="text-md font-serif font-bold text-slate-900 dark:text-slate-100">
              {t("addFilmModalTitle")}
            </h3>
            <button
              onClick={onClose}
              className="p-1 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-500 dark:text-slate-400 mb-1">
                {t("movieTitleLabel")}
              </label>
              <input
                {...register("title")}
                type="text"
                placeholder={t("movieTitlePlaceholder")}
                className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-amber-500"
              />
              {errors.title && (
                <p className="text-xs text-rose-500 mt-1">
                  {errors.title.message}
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-500 dark:text-slate-400 mb-1">
                  {t("yearLabel")}
                </label>
                <input
                  {...register("year", { valueAsNumber: true })}
                  type="number"
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-amber-500"
                />
                {errors.year && (
                  <p className="text-xs text-rose-500 mt-1">
                    {errors.year.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-500 dark:text-slate-400 mb-1">
                  {t("ratingLabel")}
                </label>
                <input
                  {...register("rating", { valueAsNumber: true })}
                  type="number"
                  step="0.1"
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-amber-500"
                />
                {errors.rating && (
                  <p className="text-xs text-rose-500 mt-1">
                    {errors.rating.message}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-slate-500 dark:text-slate-400 mb-1">
                {t("posterUrlLabel")}
              </label>
              <input
                {...register("posterUrl")}
                type="text"
                className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-amber-500"
              />
              {errors.posterUrl && (
                <p className="text-xs text-rose-500 mt-1">
                  {errors.posterUrl.message}
                </p>
              )}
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
                {t("addMovieBtn")}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
