import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getHomePage } from "@/lib/content/mdx";
import { mdxComponents } from "@/lib/content/mdx-components";
import { buildMetadata } from "@/lib/seo/metadata";
import { Hero } from "@/components/home/Hero";
import { ProjectIndex } from "@/components/work/ProjectIndex";
import { FeaturedNote } from "@/components/home/FeaturedNote";
import { ContactSection } from "@/components/home/ContactSection";
import { Container } from "@/components/layout/Container";
import { site } from "@/data/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const { frontmatter } = getHomePage(rawLocale);
  return buildMetadata({
    locale: rawLocale,
    path: "/",
    title: frontmatter.seo.title,
    description: frontmatter.seo.description,
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const dict = await getDictionary(locale);
  const { frontmatter, content } = getHomePage(locale);

  return (
    <>
      <Hero
        lines={frontmatter.hero.lines}
        manualGesture={frontmatter.hero.manualGesture}
        manualNote={frontmatter.hero.manualNote}
      />
      <ProjectIndex locale={locale} dict={dict} title={dict.work.allProjects} />
      <section className="border-t border-black py-24">
        <Container>
          <div className="col-span-1 md:col-span-8 lg:col-span-8">
            <MDXRemote source={content} components={mdxComponents} />
          </div>
        </Container>
      </section>
      <FeaturedNote slug={site.featuredNoteSlug} locale={locale} dict={dict} />
      <ContactSection locale={locale} dict={dict} />
    </>
  );
}
