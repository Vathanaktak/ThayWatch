"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { X, Search, RotateCcw, Filter, Sparkles } from "lucide-react";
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
  "Action",
  "School",
  "Thriller",
  "Drama",
  "Sci-Fi",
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
      genre: (initialGenre as any) || "All",
      sortBy: initialSortBy || "Popularity",
    },
  });

  const currentGenre = watch("genre");

  // Sync default values when modal opens or initialQuery changes
  useEffect(() => {
    if (isOpen) {
      reset({
        query: initialQuery,
        genre: (initialGenre as any) || "All",
        sortBy: initialSortBy || "Popularity",
      });
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen, initialQuery, initialGenre, initialSortBy, reset]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/75 dark:bg-black/85 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 15 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="relative z-10 w-full max-w-md rounded-3xl bg-white dark:bg-[#12080d] border border-slate-200/90 dark:border-rose-500/40 p-6 sm:p-7 shadow-2xl shadow-rose-950/20 dark:shadow-[0_0_50px_rgba(255,0,85,0.3)] text-slate-900 dark:text-slate-100 space-y-5"
            role="dialog"
            aria-modal="true"
          >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-rose-950/60 pb-3.5">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400">
              <Filter className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold tracking-wide uppercase text-slate-900 dark:text-white">
                Search & Filter
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Filter titles, cast, and genres
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            type="button"
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
            aria-label="Close filter modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit(onApply)} className="space-y-4 text-xs">
          {/* Query Input */}
          <div className="space-y-1.5">
            <label className="block text-slate-700 dark:text-slate-300 font-semibold">
              Search Title or Actor
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                {...register("query")}
                type="text"
                placeholder="e.g. Study Group, Hwang Min Hyun"
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-white/15 focus:border-rose-500 dark:focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20 text-slate-900 dark:text-white placeholder:text-slate-400 outline-none transition-all text-xs"
              />
            </div>
            {errors.query && (
              <p className="text-rose-600 dark:text-rose-400 text-[11px] mt-1">
                {errors.query.message}
              </p>
            )}
          </div>

          {/* Quick Genre Pills */}
          <div className="space-y-1.5">
            <label className="block text-slate-700 dark:text-slate-300 font-semibold">
              Genre
            </label>
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {GENRE_OPTIONS.map((g) => {
                const isSelected = currentGenre === g;
                return (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setValue("genre", g as any)}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                      isSelected
                        ? "bg-rose-500 text-white shadow-md shadow-rose-500/30"
                        : "bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                    }`}
                  >
                    {g}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sort By Select */}
          <div className="space-y-1.5">
            <label className="block text-slate-700 dark:text-slate-300 font-semibold">
              Sort By
            </label>
            <select
              {...register("sortBy")}
              className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-white/15 focus:border-rose-500 dark:focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20 text-slate-900 dark:text-white outline-none transition-all text-xs cursor-pointer"
            >
              <option value="Popularity">Most Popular</option>
              <option value="Latest">Latest Release</option>
              <option value="Top Rated">Top Rated</option>
            </select>
          </div>

          {/* Actions Footer */}
          <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-rose-950/60">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-rose-500 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/20 text-slate-700 dark:text-slate-300 font-semibold transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-400 text-white font-bold transition-all shadow-md shadow-rose-500/30 active:scale-95 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Apply Filter</span>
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