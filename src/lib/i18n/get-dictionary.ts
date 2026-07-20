import "server-only";
import type { Locale } from "./config";
import type { Dictionary } from "./dictionaries/types";

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  pt: () => import("./dictionaries/pt").then((mod) => mod.default),
  en: () => import("./dictionaries/en").then((mod) => mod.default),
  es: () => import("./dictionaries/es").then((mod) => mod.default),
};

export function getDictionary(locale: Locale): Promise<Dictionary> {
  return dictionaries[locale]();
}
