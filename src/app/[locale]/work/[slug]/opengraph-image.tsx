import { isLocale } from "@/lib/i18n/config";
import { getProjectBySlug } from "@/data/projects";
import { getProjectContent } from "@/lib/content/mdx";
import { ogContentType, ogSize, renderOgImage } from "@/lib/seo/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Filipa Lopes";

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const project = getProjectBySlug(slug);
  if (!isLocale(locale) || !project) {
    return renderOgImage({ title: "Filipa Lopes" });
  }
  const { frontmatter } = getProjectContent(slug, locale);
  return renderOgImage({ title: project.name, subtitle: frontmatter.statement });
}
