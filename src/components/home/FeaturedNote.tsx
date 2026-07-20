import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import { getNoteBySlug } from "@/data/notes";
import { getNoteContent } from "@/lib/content/mdx";
import { localizedHref } from "@/lib/i18n/paths";
import { Container } from "@/components/layout/Container";
import { Motion } from "@/components/motion/Motion";

interface FeaturedNoteProps {
  slug: string;
  locale: Locale;
  dict: Dictionary;
}

/** Secção "Featured Note" da Homepage (Secção 13). */
export function FeaturedNote({ slug, locale, dict }: FeaturedNoteProps) {
  const note = getNoteBySlug(slug);
  if (!note) return null;
  const { frontmatter } = getNoteContent(slug, locale);

  return (
    <section className="border-t border-black py-24">
      <Container>
        <Motion as="div" variant="fade" className="col-span-1 md:col-span-8 lg:col-span-12">
          <h2 className="text-h2 font-light text-black">{dict.home.featuredNoteTitle}</h2>
          <p className="mt-2 text-meta text-stone">
            {dict.noteTypes[note.typeKey]} — {new Date(note.date).getFullYear()}
          </p>
          <p className="mt-8 max-w-2xl text-h3 font-light text-black">{frontmatter.seo.title}</p>
          <Link
            href={localizedHref(locale, `/notes/${slug}`)}
            className="mt-8 inline-block text-body text-black underline underline-offset-2 hover:text-navy"
          >
            {dict.home.readNote}
          </Link>
        </Motion>
      </Container>
    </section>
  );
}
