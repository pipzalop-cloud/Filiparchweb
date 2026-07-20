import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getStaticPage } from "@/lib/content/mdx";
import { mdxComponents } from "@/lib/content/mdx-components";
import { buildMetadata } from "@/lib/seo/metadata";
import { Container } from "@/components/layout/Container";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const { frontmatter } = getStaticPage("about", rawLocale);
  return buildMetadata({
    locale: rawLocale,
    path: "/about",
    title: frontmatter.seo.title,
    description: frontmatter.seo.description,
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const dict = await getDictionary(locale);
  const { content } = getStaticPage("about", locale);

  return (
    <section className="py-24">
      <Container>
        <h1 className="col-span-1 text-h1 font-light text-black md:col-span-8 lg:col-span-8">
          {dict.about.title}
        </h1>
        <div className="col-span-1 md:col-span-8 lg:col-span-8">
          <MDXRemote source={content} components={mdxComponents} />
        </div>
      </Container>
    </section>
  );
}
