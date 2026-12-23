"use client";

import { useCallback } from "react";
import { useTranslations, type Messages } from "@/i18n/navigation";

export type MovieMessageKey = keyof Messages["movies"] & string;

const KHMER_MOVIE_TITLE_KEY_MAP: Record<string, MovieMessageKey> = {
  "the crocodile": "title_the_crocodile",
  "នេសាទក្រពើ": "title_the_crocodile",
  "the night curse of reatrei": "title_the_night_curse_of_reatrei",
  "បណ្ដាសានាងរាត្រី": "title_the_night_curse_of_reatrei",
  ama: "title_ama",
  "គាស់ផ្នូរអាម៉ា": "title_ama",
  "where's my head?": "title_wheres_my_head",
  "where’s my head?": "title_wheres_my_head",
  "wheres my head": "title_wheres_my_head",
  "ឃើញក្បាលខ្ញុំទេ?": "title_wheres_my_head",
  "tum teav": "title_tum_teav",
  "ទុំទាវ": "title_tum_teav",
  "the offspring": "title_the_offspring",
  "អ្នកស្នងបារមី": "title_the_offspring",
  "ancient village": "title_ancient_village",
  "ភូមិបុរាណ": "title_ancient_village",
  "missing body": "title_missing_body",
  "បាត់សព": "title_missing_body",
  "the dark mother": "title_the_dark_mother",
  "ម៉ែក្រឡាភ្លើង": "title_the_dark_mother",
  "unseen doctor": "title_unseen_doctor",
  "the unseen doctor": "title_unseen_doctor",
  "វិញ្ញាណនិស្សិតពេទ្យ": "title_unseen_doctor",
  "tep thida pkol meas": "title_tep_thida_pkol_meas",
  "ទេពធីតាព្កុលមាស": "title_tep_thida_pkol_meas",
};

function normalizeMovieKey(title: string): string {
  return title.trim().toLowerCase().replace(/\s+/g, " ");
}

/**
 * Translates Khmer-produced movie titles between English and Khmer
 * using the active i18n translator, while leaving non-Khmer titles unchanged.
 */
export function getTranslatedMovieTitle(
  title: string,
  t: (key: MovieMessageKey) => string,
): string {
  if (!title) return title;
  const mappedKey = KHMER_MOVIE_TITLE_KEY_MAP[normalizeMovieKey(title)];
  return mappedKey ? t(mappedKey) : title;
}

/**
 * React hook returning a function that translates Khmer movie titles
 * according to the current active locale ("en" | "kh").
 */
export function useMovieTitle() {
  const t = useTranslations("movies");
  return useCallback(
    (title: string) => getTranslatedMovieTitle(title, t),
    [t],
  );
}
