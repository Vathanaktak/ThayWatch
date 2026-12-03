import type { Messages } from "@/i18n/navigation";

type ActorMessageKey = keyof Messages["actors"] & string;

const NATIONALITY_KEY_MAP: Record<string, ActorMessageKey> = {
  "south korean": "nat_south_korean",
  american: "nat_american",
  german: "nat_german",
  british: "nat_british",
  french: "nat_french",
  australian: "nat_australian",
  canadian: "nat_canadian",
  irish: "nat_irish",
  "ghanaian-british": "nat_ghanaian_british",
  mexican: "nat_mexican",
  belgian: "nat_belgian",
};

export function getTranslatedNationality(
  nationality: string,
  t: (key: ActorMessageKey) => string,
): string {
  const mappedKey = NATIONALITY_KEY_MAP[nationality.trim().toLowerCase()];
  return mappedKey ? t(mappedKey) : nationality;
}
