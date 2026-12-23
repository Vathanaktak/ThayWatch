"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { X, Search, RotateCcw } from "lucide-react";
import { searchFilterSchema, SearchFilterFormValues } from "../schema";

interface SearchFilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (data: SearchFilterFormValues) => void;
  onClear?: () => void;
  initialQuery?: string;
  initialGenre?: string;
  initialSortBy?: "Popularity" | "Latest" | "Top Rated";
}

const GENRE_OPTIONS = [
  "All",
  "Horror",
  "Action",
  "Thriller",
  "Drama",
  "Mystery",
] as const;

export function SearchFilterModal({
  isOpen,
  onClose,
  onApply,
  onClear,
  initialQuery = "",
  initialGenre = "All",
  initialSortBy = "Popularity",
}: SearchFilterModalProps) {
  const safeGenre = (
    GENRE_OPTIONS.includes(initialGenre as (typeof GENRE_OPTIONS)[number])
      ? initialGenre
      : "All"
  ) as SearchFilterFormValues["genre"];

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SearchFilterFormValues>({
    resolver: zodResolver(searchFilterSchema),
    defaultValues: {
      query: initialQuery,
      genre: safeGenre,
      sortBy: initialSortBy || "Popularity",
    },
  });

  const currentGenre = watch("genre");

  useEffect(() => {
    if (isOpen) {
      reset({
        query: initialQuery,
        genre: safeGenre,
        sortBy: initialSortBy || "Popularity",
      });
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen, initialQuery, safeGenre, initialSortBy, reset]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleReset = () => {
    reset({
      query: "",
      genre: "All",
      sortBy: "Popularity",
    });
    onClear?.();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 w-full max-w-md rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-xl text-slate-900 dark:text-slate-100 space-y-5"
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Search & Filter
              </h3>
              <button
                onClick={onClose}
                type="button"
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label="Close filter modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit(onApply)} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="block text-slate-700 dark:text-slate-300 font-semibold">
                  Search Title
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    {...register("query")}
                    type="text"
                    placeholder="e.g. The Dark Mother, AMA, Reatrei"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-amber-500 text-slate-900 dark:text-white placeholder:text-slate-400 outline-none transition-colors text-xs"
                  />
                </div>
                {errors.query && (
                  <p className="text-rose-500 text-[11px] mt-1">
                    {errors.query.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="block text-slate-700 dark:text-slate-300 font-semibold">
                  Genre
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {GENRE_OPTIONS.map((g) => {
                    const isSelected = currentGenre === g;
                    return (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setValue("genre", g)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                          isSelected
                            ? "bg-amber-500 text-slate-950 font-semibold"
                            : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                        }`}
                      >
                        {g}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-slate-700 dark:text-slate-300 font-semibold">
                  Sort By
                </label>
                <select
                  {...register("sortBy")}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-amber-500 text-slate-900 dark:text-white outline-none transition-colors text-xs cursor-pointer"
                >
                  <option value="Popularity">Most Popular</option>
                  <option value="Latest">Latest Release</option>
                  <option value="Top Rated">Top Rated</option>
                </select>
              </div>

              <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
