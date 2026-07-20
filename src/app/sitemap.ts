import type { MetadataRoute } from "next";
import { defaultLocale, locales } from "@/lib/i18n/config";
import { getAllProjects } from "@/data/projects";
import { getAllNotes } from "@/data/notes";
import { site } from "@/data/site";

function localizedUrl(locale: string, path: string): string {
  const prefix = locale === defaultLocale ? "" : `/${locale}`;
  return `${site.url}${prefix}${path}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["/", "/work", "/notes", "/about", "/contact", "/cv"];
  const projectPaths = getAllProjects().map((project) => `/work/${project.slug}`);
  const notePaths = getAllNotes().map((note) => `/notes/${note.slug}`);
  const allPaths = [...staticPaths, ...projectPaths, ...notePaths];

  return allPaths.flatMap((path) =>
    locales.map((locale) => ({
      url: localizedUrl(locale, path),
      lastModified: new Date(),
    })),
  );
}
