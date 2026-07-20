"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { locales, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import { navItems } from "@/data/navigation";
import { localizedHref, stripLocaleFromPathname } from "@/lib/i18n/paths";
import { Container } from "./Container";

interface NavigationProps {
  locale: Locale;
  dict: Dictionary;
}

/** Componente "Navigation" da Secção 20. Lista plana, sem mega menu. */
export function Navigation({ locale, dict }: NavigationProps) {
  const pathname = usePathname() ?? "/";
  const canonicalPath = stripLocaleFromPathname(pathname);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="border-b border-black">
      <Container as="nav" aria-label={dict.nav.home} className="py-4">
        <div className="col-span-1 flex items-center justify-between md:col-span-8 lg:col-span-12">
          <Link href={localizedHref(locale, "/")} className="text-body font-medium text-black">
            {dict.meta.siteName}
          </Link>

          <button
            type="button"
            className="text-body text-black md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? dict.nav.closeMenu : dict.nav.openMenu}
          </button>

          <ul className="hidden items-center gap-x-8 md:flex">
            {navItems.map((item) => {
              const href = localizedHref(locale, item.path);
              const active = item.path === canonicalPath;
              return (
                <li key={item.key}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`text-body hover:text-navy ${active ? "text-navy" : "text-black"}`}
                  >
                    {dict.nav[item.key]}
                  </Link>
                </li>
              );
            })}
            <li>
              <ul className="flex items-center gap-x-4" aria-label={dict.nav.switchLanguage}>
                {locales.map((loc) => (
                  <li key={loc}>
                    <Link
                      href={localizedHref(loc, canonicalPath)}
                      aria-current={loc === locale ? "true" : undefined}
                      className={`text-meta uppercase hover:text-navy ${loc === locale ? "text-navy" : "text-stone"}`}
                    >
                      {loc}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          </ul>
        </div>

        {menuOpen ? (
          <ul id="mobile-nav" className="col-span-1 flex flex-col gap-y-4 pt-6 md:hidden">
            {navItems.map((item) => (
              <li key={item.key}>
                <Link
                  href={localizedHref(locale, item.path)}
                  onClick={() => setMenuOpen(false)}
                  className="text-h3 font-light text-black"
                >
                  {dict.nav[item.key]}
                </Link>
              </li>
            ))}
            <li className="flex gap-x-4 pt-4" aria-label={dict.nav.switchLanguage}>
              {locales.map((loc) => (
                <Link
                  key={loc}
                  href={localizedHref(loc, canonicalPath)}
                  className={`text-meta uppercase ${loc === locale ? "text-navy" : "text-stone"}`}
                >
                  {loc}
                </Link>
              ))}
            </li>
          </ul>
        ) : null}
      </Container>
    </header>
  );
}
