"use client";

import { useCallback } from "react";
import { useTranslations, type Messages } from "@/i18n/navigation";

export type ActorMessageKey = keyof Messages["actors"] & string;

const NATIONALITY_KEY_MAP: Record<string, ActorMessageKey> = {
  cambodian: "nat_cambodian",
  khmer: "nat_cambodian",
  "ខ្មែរ": "nat_cambodian",
  "កម្ពុជា": "nat_cambodian",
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

const KHMER_ACTOR_NAME_KEY_MAP: Record<string, ActorMessageKey> = {
  "shin yubin": "actor_shin_yubin",
  "yubin shin": "actor_shin_yubin",
  "ស៊ីន យូប៊ីន": "actor_shin_yubin",
  "khat vaihang": "actor_khat_vaihang",
  "ខាត់ វ៉ៃហាំង": "actor_khat_vaihang",
  "tharoth sam": "actor_tharoth_sam",
  "sam tharoth": "actor_tharoth_sam",
  "សំ ថារ័ត្ន": "actor_tharoth_sam",
  "princess norodom jenna": "actor_norodom_jenna",
  "norodom jenna": "actor_norodom_jenna",
  "នរោត្តម ចេណ្ណា": "actor_norodom_jenna",
  "preap sovath": "actor_preap_sovath",
  "ព្រាប សុវត្ថិ": "actor_preap_sovath",
  "dy saveth": "actor_dy_saveth",
  "ឌី សាវ៉េត": "actor_dy_saveth",
  "tep rindaro": "actor_tep_rindaro",
  "ទេព រិនដារ៉ូ": "actor_tep_rindaro",
  "danh monika": "actor_danh_monika",
  "ដាញ់ ម៉ូនីកា": "actor_danh_monika",
  "sok sophea": "actor_sok_sophea",
  "សុខ សុភា": "actor_sok_sophea",
  "keo pich pisey": "actor_keo_pich_pisey",
  "កែវ ពេជ្រពិសី": "actor_keo_pich_pisey",
  "mean sonyta": "actor_mean_sonyta",
  "មាន សូនីតា": "actor_mean_sonyta",
  "sok somavattey": "actor_sok_somavattey",
  "សុខ សោម៉ាវត្តី": "actor_sok_somavattey",
  "seng chanlaiee": "actor_seng_chanlaiee",
  "សេង ចាន់ឡៃអ៊ី": "actor_seng_chanlaiee",
};

export function getTranslatedNationality(
  nationality: string,
  t: (key: ActorMessageKey) => string,
): string {
  const mappedKey = NATIONALITY_KEY_MAP[nationality.trim().toLowerCase()];
  return mappedKey ? t(mappedKey) : nationality;
}

export function getTranslatedActorName(
  name: string,
  t: (key: ActorMessageKey) => string,
): string {
  if (!name) return name;
  const normalized = name.trim().toLowerCase().replace(/\s+/g, " ");
  const mappedKey = KHMER_ACTOR_NAME_KEY_MAP[normalized];
  return mappedKey ? t(mappedKey) : name;
}

export function useActorName() {
  const t = useTranslations("actors");
  return useCallback((name: string) => getTranslatedActorName(name, t), [t]);
}
