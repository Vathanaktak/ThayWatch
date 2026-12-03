"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import Link from "next/link";
import { redirect, usePathname, useRouter } from "next/navigation";
import enMessages from "./message/en.json";
import khMessages from "./message/kh.json";
import {
  defaultLocale,
  isValidLocale,
  LOCALE_CHANGE_EVENT,
  LOCALE_COOKIE_NAME,
  LOCALE_STORAGE_KEY,
  localeMetadata,
  type Locale,
} from "./config";

export type Messages = typeof enMessages;
export type Namespace = keyof Messages;

const dictionaries: Record<Locale, Messages> = {
  en: enMessages,
  kh: khMessages,
};

interface I18nContextValue {
  locale: Locale;
  messages: Messages;
  setLocale: (nextLocale: Locale) => void;
  toggleLocale: () => void;
}

const I18nContext = createContext<I18nContextValue>({
  locale: defaultLocale,
  messages: enMessages,
  setLocale: () => {},
  toggleLocale: () => {},
});

function applyDocumentLocale(locale: Locale) {
  if (typeof document === "undefined") return;
  document.documentElement.lang = localeMetadata[locale].htmlLang;
  document.documentElement.dataset.locale = locale;
}

function writeLocaleCookie(locale: Locale) {
  if (typeof document === "undefined") return;
  document.cookie = `${LOCALE_COOKIE_NAME}=${locale}; path=/; max-age=31536000; SameSite=Lax`;
}

export function I18nProvider({
  initialLocale = defaultLocale,
  children,
}: {
  initialLocale?: Locale;
  children: React.ReactNode;
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  useEffect(() => {
    const syncStoredLocale = () => {
      try {
        const stored = localStorage.getItem(LOCALE_STORAGE_KEY);
        if (isValidLocale(stored)) {
          setLocaleState(stored);
          applyDocumentLocale(stored);
          writeLocaleCookie(stored);
          return;
        }
      } catch {
        // Ignore storage read errors
      }
      applyDocumentLocale(initialLocale);
    };

    syncStoredLocale();
    window.addEventListener("storage", syncStoredLocale);
    window.addEventListener(LOCALE_CHANGE_EVENT, syncStoredLocale);

    return () => {
      window.removeEventListener("storage", syncStoredLocale);
      window.removeEventListener(LOCALE_CHANGE_EVENT, syncStoredLocale);
    };
  }, [initialLocale]);

  const setLocale = useCallback((nextLocale: Locale) => {
    setLocaleState(nextLocale);
    applyDocumentLocale(nextLocale);
    writeLocaleCookie(nextLocale);
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
      window.dispatchEvent(new Event(LOCALE_CHANGE_EVENT));
    } catch {
      // Ignore storage write errors
    }
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === "en" ? "kh" : "en");
  }, [locale, setLocale]);

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      messages: dictionaries[locale] ?? enMessages,
      setLocale,
      toggleLocale,
    }),
    [locale, setLocale, toggleLocale],
  );

  return React.createElement(I18nContext.Provider, { value }, children);
}

export function useI18n() {
  return useContext(I18nContext);
}

export function useLocale(): Locale {
  return useContext(I18nContext).locale;
}

export function useTranslations<N extends Namespace>(namespace: N) {
  const { messages } = useContext(I18nContext);
  const section = messages[namespace];

  return useCallback(
    <K extends keyof Messages[N] & string>(
      key: K,
      params?: Record<string, string | number>,
    ): string => {
      const raw = (section?.[key] as string | undefined) ?? key;
      if (!params) return raw;
      return Object.entries(params).reduce(
        (acc, [paramKey, paramValue]) =>
          acc.replaceAll(`{${paramKey}}`, String(paramValue)),
        raw,
      );
    },
    [section],
  );
}

export { Link, redirect, usePathname, useRouter };
