import { isLocale } from "@/lib/i18n/config";
import { getNoteBySlug } from "@/data/notes";
import { getNoteContent } from "@/lib/content/mdx";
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
  const note = getNoteBySlug(slug);
  if (!isLocale(locale) || !note) {
    return renderOgImage({ title: "Filipa Lopes" });
  }
  const { frontmatter } = getNoteContent(slug, locale);
  return renderOgImage({ title: frontmatter.seo.title });
}
