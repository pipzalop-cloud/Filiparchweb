import type { Locale } from "@/lib/i18n/config";

export const site = {
  name: "Filipa Lopes",
  email: "hello@filipalopes.com",
  linkedin: "https://www.linkedin.com/in/filipa-lopes",
  url: "https://filipalopes.com",
  featuredNoteSlug: "sobre-desenhar-antes-de-medir",
};

export const cvDocuments: Record<Locale, string | null> = {
  pt: "/documents/filipa-lopes-cv-pt.pdf",
  en: "/documents/filipa-lopes-cv-en.pdf",
  es: "/documents/filipa-lopes-cv-es.pdf",
};
