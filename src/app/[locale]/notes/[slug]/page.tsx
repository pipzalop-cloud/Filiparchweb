import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { isLocale, locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getAllNotes, getNoteBySlug } from "@/data/notes";
import { getNoteContent } from "@/lib/content/mdx";
import { mdxComponents } from "@/lib/content/mdx-components";
import { localizedHref } from "@/lib/i18n/paths";
import { buildMetadata } from "@/lib/seo/metadata";
import { Container } from "@/components/layout/Container";
import { Metadata as MetadataList } from "@/components/content/Metadata";

export function generateStaticParams() {
  const notes = getAllNotes();
  return locales.flatMap((locale) => notes.map((note) => ({ locale, slug: note.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) return {};
  const note = getNoteBySlug(slug);
  if (!note) return {};
  const { frontmatter } = getNoteContent(slug, rawLocale);
  return buildMetadata({
    locale: rawLocale,
    path: `/notes/${slug}`,
    title: frontmatter.seo.title,
    description: frontmatter.seo.description,
  });
}

export default async function NotePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const note = getNoteBySlug(slug);
  if (!note) notFound();

  const dict = await getDictionary(locale);
  const { frontmatter, content } = getNoteContent(slug, locale);

  return (
    <>
      <header className="pb-8 pt-16 md:pt-24">
        <Container>
          <div className="col-span-1 md:col-span-8 lg:col-span-8">
            <Link
              href={localizedHref(locale, "/notes")}
              className="text-meta text-stone hover:text-navy"
            >
              {dict.notes.backToNotes}
            </Link>
            <h1 className="mt-4 text-h1 font-light text-black">{frontmatter.seo.title}</h1>
            <MetadataList
              className="mt-8"
              items={[
                { label: dict.notes.title, value: dict.noteTypes[note.typeKey] },
                { label: dict.work.yearLabel, value: String(new Date(note.date).getFullYear()) },
              ]}
            />
          </div>
        </Container>
      </header>
      <section className="pb-24">
        <Container>
          <div className="col-span-1 md:col-span-8 lg:col-span-8">
            <MDXRemote source={content} components={mdxComponents} />
          </div>
        </Container>
      </section>
    </>
  );
}
