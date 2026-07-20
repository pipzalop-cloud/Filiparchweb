import { z } from "zod";

/** Categorias de imagem — Secção 19. Chaves internas em inglês, texto visível
 * vem de dict.imageCategories. */
export const ImageCategorySchema = z.enum([
  "plans",
  "sections",
  "diagrams",
  "models",
  "sketches",
  "photographs",
  "renders",
  "collages",
]);
export type ImageCategory = z.infer<typeof ImageCategorySchema>;

/** Referência a um elemento manual (Secção 10) — pode ainda não existir
 * fisicamente; ver src/lib/content/assets.ts para o placeholder. */
export const ManualAssetRefSchema = z.object({
  src: z.string().optional(),
  alt: z.string().min(1),
  note: z.string().optional(),
});
export type ManualAssetRef = z.infer<typeof ManualAssetRefSchema>;

export const SeoSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1).max(160),
});

export const HeroSchema = z.object({
  lines: z.array(z.string().min(1)).min(1).max(3),
  manualGesture: ManualAssetRefSchema,
  manualNote: ManualAssetRefSchema,
});

export const PageFrontmatterSchema = z.object({
  seo: SeoSchema,
});
export type PageFrontmatter = z.infer<typeof PageFrontmatterSchema>;

export const HomeFrontmatterSchema = z.object({
  seo: SeoSchema,
  hero: HeroSchema,
});
export type HomeFrontmatter = z.infer<typeof HomeFrontmatterSchema>;

export const ProjectFrontmatterSchema = z.object({
  seo: SeoSchema,
  statement: z.string().min(1).optional(),
  ogImage: ManualAssetRefSchema.optional(),
});
export type ProjectFrontmatter = z.infer<typeof ProjectFrontmatterSchema>;

export const NoteFrontmatterSchema = z.object({
  seo: SeoSchema,
});
export type NoteFrontmatter = z.infer<typeof NoteFrontmatterSchema>;
