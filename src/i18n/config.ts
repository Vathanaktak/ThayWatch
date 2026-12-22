export const locales = ["en", "kh"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const LOCALE_STORAGE_KEY = "ThayWatch_locale";
export const LOCALE_COOKIE_NAME = "NEXT_LOCALE";
export const LOCALE_CHANGE_EVENT = "ThayWatch-locale-changed";

export const localeMetadata: Record<
  Locale,
  {
    label: string;
    shortLabel: string;
    htmlLang: string;
  }
> = {
  en: {
    label: "English",
    shortLabel: "EN",
    htmlLang: "en",
  },
  kh: {
    label: "ភាសាខ្មែរ",
    shortLabel: "ខ្មែរ",
    htmlLang: "km",
  },
};

export function isValidLocale(value: unknown): value is Locale {
  return (
    typeof value === "string" && (locales as readonly string[]).includes(value)
  );
}
