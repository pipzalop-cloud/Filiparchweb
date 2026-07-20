import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import { getNoteBySlug } from "@/data/notes";
import { getNoteContent } from "@/lib/content/mdx";
import { localizedHref } from "@/lib/i18n/paths";
import { Container } from "@/components/layout/Container";

interface RelatedNoteProps {
  slug: string;
  locale: Locale;
  dict: Dictionary;
}

/** Secção "Related Note" da estrutura de página de projeto (Secção 15). */
export function RelatedNote({ slug, locale, dict }: RelatedNoteProps) {
  const note = getNoteBySlug(slug);
  if (!note) return null;
  const { frontmatter } = getNoteContent(slug, locale);

  return (
    <section className="border-t border-black py-16">
      <Container>
        <div className="col-span-1 md:col-span-8 lg:col-span-12">
          <p className="text-meta text-stone">{dict.work.relatedNote}</p>
          <Link
            href={localizedHref(locale, `/notes/${slug}`)}
            className="mt-2 inline-block text-h3 font-light text-black hover:text-navy"
          >
            {frontmatter.seo.title}
          </Link>
        </div>
      </Container>
    </section>
  );
}
