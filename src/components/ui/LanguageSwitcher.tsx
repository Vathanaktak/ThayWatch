"use client";

import { motion } from "framer-motion";
import { Languages } from "lucide-react";
import { locales, localeMetadata, type Locale } from "@/i18n/config";
import { useI18n, useTranslations } from "@/i18n/navigation";

interface LanguageSwitcherProps {
  variant?: "navbar" | "sidebar";
}

export function LanguageSwitcher({
  variant = "navbar",
}: LanguageSwitcherProps) {
  const { locale, setLocale } = useI18n();
  const t = useTranslations("navbar");

  if (variant === "sidebar") {
    return (
      <div className="inline-flex items-center p-0.5 rounded-full bg-white/10 border border-white/10">
        {locales.map((item: Locale) => {
          const active = locale === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setLocale(item)}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                active
                  ? "bg-amber-500 text-slate-950 shadow-sm"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              {localeMetadata[item].shortLabel}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label={t("switchLanguage")}
      title={t("switchLanguage")}
      className="inline-flex items-center gap-0.5 p-0.5 rounded-xl bg-slate-100 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/70"
    >
      <Languages className="hidden xl:block w-3.5 h-3.5 ml-1.5 mr-0.5 text-slate-500 dark:text-slate-400 shrink-0" />
      {locales.map((item: Locale) => {
        const active = locale === item;
        return (
          <button
            key={item}
            type="button"
            onClick={() => setLocale(item)}
            className={`relative px-2 py-1 text-[11px] font-bold rounded-lg transition-colors cursor-pointer select-none ${
              active
                ? "text-slate-950"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            {active && (
              <motion.span
                layoutId="active-locale-pill"
                transition={{ type: "spring", stiffness: 450, damping: 32 }}
                className="absolute inset-0 rounded-lg bg-amber-500 shadow-xs"
              />
            )}
            <span className="relative z-10">
              {localeMetadata[item].shortLabel}
            </span>
          </button>
        );
      })}
    </div>
  );
}
