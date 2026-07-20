import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getAllNotes } from "@/data/notes";
import { getNoteContent } from "@/lib/content/mdx";
import { localizedHref } from "@/lib/i18n/paths";
import { buildMetadata } from "@/lib/seo/metadata";
import { Container } from "@/components/layout/Container";
import { Motion } from "@/components/motion/Motion";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const dict = await getDictionary(rawLocale);
  return buildMetadata({
    locale: rawLocale,
    path: "/notes",
    title: dict.notes.title,
    description: dict.meta.defaultDescription,
  });
}

export default async function NotesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const dict = await getDictionary(locale);
  const notes = getAllNotes().map((note) => ({
    ...note,
    frontmatter: getNoteContent(note.slug, locale).frontmatter,
  }));

  return (
    <section className="py-24">
      <Container>
        <h1 className="col-span-1 mb-12 text-h2 font-light text-black md:col-span-8 lg:col-span-12">
          {dict.notes.indexTitle}
        </h1>
        <ol className="col-span-1 flex flex-col md:col-span-8 lg:col-span-12">
          {notes.map((note) => (
            <Motion
              key={note.slug}
              as="li"
              variant="fade"
              className="border-t border-black last:border-b"
            >
              <Link
                href={localizedHref(locale, `/notes/${note.slug}`)}
                className="group flex flex-col gap-y-2 py-6 md:flex-row md:items-baseline md:justify-between md:gap-x-8"
              >
                <span className="text-h3 font-light text-black group-hover:text-navy">
                  {note.frontmatter.seo.title}
                </span>
                <span className="flex gap-x-8 text-meta text-stone">
                  <span>{dict.noteTypes[note.typeKey]}</span>
                  <span>{new Date(note.date).getFullYear()}</span>
                </span>
              </Link>
            </Motion>
          ))}
        </ol>
      </Container>
    </section>
  );
}
