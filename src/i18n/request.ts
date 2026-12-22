import { cookies } from "next/headers";
import enMessages from "./message/en.json";
import khMessages from "./message/kh.json";
import {
  defaultLocale,
  isValidLocale,
  LOCALE_COOKIE_NAME,
  type Locale,
} from "./config";

export type Messages = typeof enMessages;

const dictionaries: Record<Locale, Messages> = {
  en: enMessages,
  kh: khMessages,
};

export function getMessagesByLocale(locale: Locale): Messages {
  return dictionaries[locale] ?? dictionaries[defaultLocale];
}

export async function getRequestConfig() {
  const cookieStore = await cookies();
  const cookieLocale = cookieStore.get(LOCALE_COOKIE_NAME)?.value;
  const locale: Locale = isValidLocale(cookieLocale)
    ? cookieLocale
    : defaultLocale;

  return {
    locale,
    messages: getMessagesByLocale(locale),
  };
}
