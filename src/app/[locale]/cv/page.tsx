import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getStaticPage } from "@/lib/content/mdx";
import { mdxComponents } from "@/lib/content/mdx-components";
import { buildMetadata } from "@/lib/seo/metadata";
import { Container } from "@/components/layout/Container";
import { cvDocuments } from "@/data/site";
import { documentExists } from "@/lib/content/assets";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const { frontmatter } = getStaticPage("cv", rawLocale);
  return buildMetadata({
    locale: rawLocale,
    path: "/cv",
    title: frontmatter.seo.title,
    description: frontmatter.seo.description,
  });
}

/** Página de CV — degrada graciosamente se o PDF do locale ainda não existir. */
export default async function CvPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const dict = await getDictionary(locale);
  const { content } = getStaticPage("cv", locale);
  const cvPath = cvDocuments[locale];
  const cvAvailable = documentExists(cvPath);

  return (
    <section className="py-24">
      <Container>
        <h1 className="col-span-1 text-h1 font-light text-black md:col-span-8 lg:col-span-8">
          {dict.cv.title}
        </h1>
        <div className="col-span-1 mt-8 md:col-span-8 lg:col-span-8">
          <MDXRemote source={content} components={mdxComponents} />
        </div>
        <div className="col-span-1 mt-12 md:col-span-8 lg:col-span-8">
          {cvAvailable && cvPath ? (
            <a
              href={cvPath}
              download
              className="inline-block text-body text-black underline underline-offset-2 hover:text-navy"
            >
              {dict.cv.download}
            </a>
          ) : (
            <p className="text-body text-stone">{dict.cv.unavailable}</p>
          )}
        </div>
      </Container>
    </section>
  );
}
