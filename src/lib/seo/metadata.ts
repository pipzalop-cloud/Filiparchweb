import type { Metadata } from "next";
import { defaultLocale, locales, localeToBcp47, type Locale } from "@/lib/i18n/config";
import { site } from "@/data/site";

interface BuildMetadataOptions {
  locale: Locale;
  /** Path canónico, sem prefixo de locale (ex.: "/work/quarry-house"). */
  path: string;
  title: string;
  description: string;
}

/** Título/descrição/OG/alternates de idioma (Secção 26) — usado por todas as páginas. */
export function buildMetadata({ locale, path, title, description }: BuildMetadataOptions): Metadata {
  const languages: Record<string, string> = { "x-default": path };
  for (const loc of locales) {
    const prefix = loc === defaultLocale ? "" : `/${loc}`;
    languages[localeToBcp47[loc]] = `${prefix}${path}`;
  }

  const canonicalPath = `${locale === defaultLocale ? "" : `/${locale}`}${path}`;

  return {
    title,
    description,
    metadataBase: new URL(site.url),
    alternates: {
      canonical: canonicalPath,
      languages,
    },
    openGraph: {
      title,
      description,
      url: canonicalPath,
      siteName: site.name,
      locale: localeToBcp47[locale],
      type: "website",
    },
  };
}
