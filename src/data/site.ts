import type { Locale } from "@/lib/i18n/config";

export const site = {
  name: "Filipa Lopes",
  email: "filipa.arch@gmail.com",
  linkedin: "https://www.linkedin.com/in/filipa-a-lopes",
  // Define NEXT_PUBLIC_SITE_URL na Vercel quando houver domínio próprio;
  // até lá usa o URL de produção atual.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://filiparchweb.vercel.app",
  featuredNoteSlug: "sobre-desenhar-antes-de-medir",
};

export const cvDocuments: Record<Locale, string | null> = {
  pt: "/documents/filipa-lopes-cv-pt.pdf",
  en: "/documents/filipa-lopes-cv-en.pdf",
  es: "/documents/filipa-lopes-cv-es.pdf",
};
