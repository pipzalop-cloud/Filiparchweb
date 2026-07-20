import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import { site } from "@/data/site";
import { localizedHref } from "@/lib/i18n/paths";

interface ContactDetailsProps {
  locale: Locale;
  dict: Dictionary;
}

/** Secção 18 — apenas Email/LinkedIn/CV, sem formulário. Partilhado entre a
 * Home e a página de Contacto. */
export function ContactDetails({ locale, dict }: ContactDetailsProps) {
  return (
    <dl className="flex flex-col gap-y-6">
      <div className="flex flex-col gap-y-2">
        <dt className="text-meta text-stone">{dict.contact.email}</dt>
        <dd>
          <a href={`mailto:${site.email}`} className="text-h3 font-light text-black hover:text-navy">
            {site.email}
          </a>
        </dd>
      </div>
      <div className="flex flex-col gap-y-2">
        <dt className="text-meta text-stone">{dict.contact.linkedin}</dt>
        <dd>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-h3 font-light text-black hover:text-navy"
          >
            LinkedIn
          </a>
        </dd>
      </div>
      <div className="flex flex-col gap-y-2">
        <dt className="text-meta text-stone">{dict.contact.cv}</dt>
        <dd>
          <Link
            href={localizedHref(locale, "/cv")}
            className="text-h3 font-light text-black hover:text-navy"
          >
            {dict.cv.download}
          </Link>
        </dd>
      </div>
    </dl>
  );
}
