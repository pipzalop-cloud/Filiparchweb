import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { isLocale, locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getAllProjects, getProjectBySlug, getNextProject } from "@/data/projects";
import { getProjectContent } from "@/lib/content/mdx";
import { mdxComponents } from "@/lib/content/mdx-components";
import { buildMetadata } from "@/lib/seo/metadata";
import { ProjectHeader } from "@/components/work/ProjectHeader";
import { RelatedNote } from "@/components/work/RelatedNote";
import { NextProjectLink } from "@/components/work/NextProjectLink";
import { Container } from "@/components/layout/Container";

export function generateStaticParams() {
  const projects = getAllProjects();
  return locales.flatMap((locale) => projects.map((project) => ({ locale, slug: project.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) return {};
  const project = getProjectBySlug(slug);
  if (!project) return {};
  const { frontmatter } = getProjectContent(slug, rawLocale);
  return buildMetadata({
    locale: rawLocale,
    path: `/work/${slug}`,
    title: frontmatter.seo.title,
    description: frontmatter.seo.description,
  });
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const dict = await getDictionary(locale);
  const { frontmatter, content } = getProjectContent(slug, locale);
  const next = getNextProject(slug);

  return (
    <>
      <ProjectHeader project={project} dict={dict} statement={frontmatter.statement} />
      <section className="pb-24">
        <Container>
          <div className="col-span-1 md:col-span-8 lg:col-span-8">
            <MDXRemote source={content} components={mdxComponents} />
          </div>
        </Container>
      </section>
      {project.relatedNoteSlug ? (
        <RelatedNote slug={project.relatedNoteSlug} locale={locale} dict={dict} />
      ) : null}
      <NextProjectLink project={next} locale={locale} dict={dict} />
    </>
  );
}
