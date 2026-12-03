import type { Messages } from "@/i18n/navigation";

type GenreMessageKey = keyof Messages["genres"] & string;

const GENRE_KEY_MAP: Record<string, GenreMessageKey> = {
  action: "name_action",
  adventure: "name_adventure",
  animation: "name_animation",
  comedy: "name_comedy",
  crime: "name_crime",
  drama: "name_drama",
  horror: "name_horror",
  romance: "name_romance",
  "sci-fi": "name_sci_fi",
  thriller: "name_thriller",
};

export function getTranslatedGenreTitle(
  genreIdOrTitle: string,
  fallbackTitle: string,
  t: (key: GenreMessageKey) => string,
): string {
  const normalized = genreIdOrTitle.trim().toLowerCase().replace(/\s+/g, "-");
  const mappedKey = GENRE_KEY_MAP[normalized];
  return mappedKey ? t(mappedKey) : fallbackTitle;
}
