export type NoteTypeKey = "reflection" | "sketchbook" | "reference" | "annotatedImage" | "fragment";

export interface Note {
  slug: string;
  /** ISO date (YYYY-MM-DD) */
  date: string;
  typeKey: NoteTypeKey;
  relatedProjectSlug?: string;
}

export const notes: Note[] = [
  {
    slug: "sobre-desenhar-antes-de-medir",
    date: "2025-03-10",
    typeKey: "reflection",
    relatedProjectSlug: "quarry-house",
  },
  {
    slug: "cadernos-de-pedreira",
    date: "2025-01-22",
    typeKey: "sketchbook",
    relatedProjectSlug: "quarry-house",
  },
  {
    slug: "referencia-atlas",
    date: "2024-11-05",
    typeKey: "reference",
    relatedProjectSlug: "atlas-pavilion",
  },
  {
    slug: "fragmento-corredor",
    date: "2024-08-14",
    typeKey: "fragment",
    relatedProjectSlug: "red-corridor",
  },
];

export function getAllNotes(): Note[] {
  return [...notes].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getNoteBySlug(slug: string): Note | undefined {
  return notes.find((note) => note.slug === slug);
}
