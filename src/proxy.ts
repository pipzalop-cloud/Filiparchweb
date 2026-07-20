import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, locales } from "@/lib/i18n/config";

/**
 * Next.js 16 renomeou "middleware" para "proxy" (mesma API/comportamento).
 * Aqui resolve-se o routing i18n: pt-PT vive na raiz sem prefixo (rewrite
 * interno para /pt), en/es usam prefixo de URL visível.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Nunca expor o prefixo /pt publicamente: canonicaliza para a raiz.
  if (pathname === "/pt" || pathname.startsWith("/pt/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.replace(/^\/pt/, "") || "/";
    return NextResponse.redirect(url, 308);
  }

  const nonDefaultLocales = locales.filter((locale) => locale !== defaultLocale);
  const hasLocalePrefix = nonDefaultLocales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );

  if (hasLocalePrefix) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!_next|favicon.ico|.*\\..*).*)"],
};
