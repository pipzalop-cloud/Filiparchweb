import { isLocale } from "@/lib/i18n/config";
import { getHomePage } from "@/lib/content/mdx";
import { ogContentType, ogSize, renderOgImage } from "@/lib/seo/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Filipa Lopes";

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const title = isLocale(locale) ? getHomePage(locale).frontmatter.seo.title : "Filipa Lopes";
  return renderOgImage({ title });
}
