import { isLocale } from "@/lib/i18n/config";
import { getStaticPage } from "@/lib/content/mdx";
import { ogContentType, ogSize, renderOgImage } from "@/lib/seo/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Contact — Filipa Lopes";

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const title = isLocale(locale)
    ? getStaticPage("contact", locale).frontmatter.seo.title
    : "Filipa Lopes";
  return renderOgImage({ title });
}
