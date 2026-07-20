import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { ZodType } from "zod";
import type { Locale } from "@/lib/i18n/config";
import {
  HomeFrontmatterSchema,
  NoteFrontmatterSchema,
  PageFrontmatterSchema,
  ProjectFrontmatterSchema,
  type HomeFrontmatter,
  type NoteFrontmatter,
  type PageFrontmatter,
  type ProjectFrontmatter,
} from "./schema";

const CONTENT_DIR = path.join(process.cwd(), "src", "content");

interface RawContent {
  data: Record<string, unknown>;
  content: string;
}

function readMdxFile(relativePath: string): RawContent {
  const fullPath = path.join(CONTENT_DIR, relativePath);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Ficheiro de conteúdo em falta: src/content/${relativePath}`);
  }
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);
  return { data, content };
}

function parseFrontmatter<T>(schema: ZodType<T>, data: unknown, relativePath: string): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new Error(
      `Frontmatter inválido em src/content/${relativePath}:\n${result.error.message}`,
    );
  }
  return result.data;
}

export interface ContentEntry<F> {
  frontmatter: F;
  content: string;
}

export function getHomePage(locale: Locale): ContentEntry<HomeFrontmatter> {
  const relativePath = `pages/home/${locale}.mdx`;
  const { data, content } = readMdxFile(relativePath);
  return { frontmatter: parseFrontmatter(HomeFrontmatterSchema, data, relativePath), content };
}

export function getStaticPage(
  slug: "about" | "contact" | "cv",
  locale: Locale,
): ContentEntry<PageFrontmatter> {
  const relativePath = `pages/${slug}/${locale}.mdx`;
  const { data, content } = readMdxFile(relativePath);
  return { frontmatter: parseFrontmatter(PageFrontmatterSchema, data, relativePath), content };
}

export function getProjectContent(slug: string, locale: Locale): ContentEntry<ProjectFrontmatter> {
  const relativePath = `projects/${slug}/${locale}.mdx`;
  const { data, content } = readMdxFile(relativePath);
  return { frontmatter: parseFrontmatter(ProjectFrontmatterSchema, data, relativePath), content };
}

export function getNoteContent(slug: string, locale: Locale): ContentEntry<NoteFrontmatter> {
  const relativePath = `notes/${slug}/${locale}.mdx`;
  const { data, content } = readMdxFile(relativePath);
  return { frontmatter: parseFrontmatter(NoteFrontmatterSchema, data, relativePath), content };
}
