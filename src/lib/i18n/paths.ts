import { defaultLocale, locales, type Locale } from "./config";

/** Remove um eventual prefixo de locale (/en, /es) do início do pathname. */
export function stripLocaleFromPathname(pathname: string): string {
  for (const locale of locales) {
    if (locale === defaultLocale) continue;
    if (pathname === `/${locale}`) return "/";
    if (pathname.startsWith(`/${locale}/`)) return pathname.slice(`/${locale}`.length);
  }
  return pathname;
}

/** Constrói o path equivalente noutro locale, preservando o resto da rota. */
export function getLocalizedPath(pathname: string, targetLocale: Locale): string {
  const bare = stripLocaleFromPathname(pathname);
  if (targetLocale === defaultLocale) return bare;
  return `/${targetLocale}${bare === "/" ? "" : bare}`;
}

export function localizedHref(locale: Locale, path: string): string {
  const normalized = path === "/" ? "" : path;
  if (locale === defaultLocale) return path === "" ? "/" : path;
  return `/${locale}${normalized}`;
}
