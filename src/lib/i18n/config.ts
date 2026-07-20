export const locales = ["pt", "en", "es"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "pt";

/** Locale interno da rota → tag BCP-47 para <html lang>. */
export const localeToBcp47: Record<Locale, string> = {
  pt: "pt-PT",
  en: "en",
  es: "es-ES",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
