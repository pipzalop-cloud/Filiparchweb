import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import type { Project } from "@/data/projects";
import { Container } from "@/components/layout/Container";
import { Metadata } from "@/components/content/Metadata";
import { Motion } from "@/components/motion/Motion";

interface ProjectHeaderProps {
  project: Project;
  dict: Dictionary;
  statement?: string;
}

/** Componente "Project Header" da Secção 20 — abre a estrutura da Secção 15. */
export function ProjectHeader({ project, dict, statement }: ProjectHeaderProps) {
  return (
    <header className="pb-16 pt-16 md:pt-24">
      <Container>
        <Motion as="div" variant="reveal" className="col-span-1 md:col-span-8 lg:col-span-12">
          <p className="text-meta text-stone">({String(project.order).padStart(2, "0")})</p>
          <h1 className="mt-4 text-h1 font-light text-black">{project.name}</h1>
          {statement ? (
            <p className="mt-8 max-w-3xl text-h3 font-light text-black">{statement}</p>
          ) : null}
          <Metadata
            className="mt-12"
            items={[
              { label: dict.work.categoryLabel, value: dict.categories[project.categoryKey] },
              { label: dict.work.yearLabel, value: String(project.year) },
            ]}
          />
        </Motion>
      </Container>
    </header>
  );
}
