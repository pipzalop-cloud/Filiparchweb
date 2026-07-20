import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import { site } from "@/data/site";
import { localizedHref } from "@/lib/i18n/paths";
import { Container } from "./Container";

interface FooterProps {
  locale: Locale;
  dict: Dictionary;
}

/** Componente "Footer" da Secção 20. Contacto (Secção 18): Email/LinkedIn/CV. */
export function Footer({ locale, dict }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-black py-12">
      <Container>
        <div className="col-span-1 flex flex-col gap-y-4 md:col-span-8 md:flex-row md:items-center md:justify-between lg:col-span-12">
          <div className="flex flex-col gap-y-2 text-body text-black">
            <a href={`mailto:${site.email}`} className="hover:text-navy">
              {site.email}
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-navy"
            >
              LinkedIn
            </a>
            <Link href={localizedHref(locale, "/cv")} className="hover:text-navy">
              {dict.nav.cv}
            </Link>
          </div>
          <p className="text-meta text-stone">
            © {year} {site.name}. {dict.footer.rights}
          </p>
        </div>
      </Container>
    </footer>
  );
}
