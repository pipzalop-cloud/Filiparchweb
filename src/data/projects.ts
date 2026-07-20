export type CategoryKey = "housing" | "pavilion" | "installation" | "archive" | "studio";

export interface Project {
  /** Nome do projeto — nunca traduzido (Secção 12). */
  slug: string;
  name: string;
  order: number;
  year: number;
  categoryKey: CategoryKey;
  relatedNoteSlug?: string;
}

/** Fonte única da verdade dos 5 projetos (Secção 11). Não traduzir nomes/ordem/ano. */
export const projects: Project[] = [
  {
    slug: "quarry-house",
    name: "Quarry House",
    order: 1,
    year: 2025,
    categoryKey: "housing",
    relatedNoteSlug: "sobre-desenhar-antes-de-medir",
  },
  {
    slug: "atlas-pavilion",
    name: "Atlas Pavilion",
    order: 2,
    year: 2024,
    categoryKey: "pavilion",
    relatedNoteSlug: "referencia-atlas",
  },
  {
    slug: "red-corridor",
    name: "Red Corridor",
    order: 3,
    year: 2024,
    categoryKey: "installation",
    relatedNoteSlug: "fragmento-corredor",
  },
  {
    slug: "coastal-archive",
    name: "Coastal Archive",
    order: 4,
    year: 2023,
    categoryKey: "archive",
  },
  {
    slug: "studio-zero",
    name: "Studio Zero",
    order: 5,
    year: 2023,
    categoryKey: "studio",
  },
];

export function getAllProjects(): Project[] {
  return [...projects].sort((a, b) => a.order - b.order);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** Próximo projeto na sequência editorial, com wrap-around (Studio Zero → Quarry House). */
export function getNextProject(currentSlug: string): Project {
  const ordered = getAllProjects();
  const index = ordered.findIndex((project) => project.slug === currentSlug);
  const nextIndex = (index + 1) % ordered.length;
  return ordered[nextIndex];
}
