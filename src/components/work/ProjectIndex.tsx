import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import { getAllProjects } from "@/data/projects";
import { localizedHref } from "@/lib/i18n/paths";
import { Container } from "@/components/layout/Container";
import { Motion } from "@/components/motion/Motion";

interface ProjectIndexProps {
  locale: Locale;
  dict: Dictionary;
  title?: string;
}

/**
 * Componente "Project Index" da Secção 20, formato editorial da Secção 14.
 * Nunca cartões nem thumbnails (permanentes ou em hover) — lista puramente
 * tipográfica: (01) Nome / Categoria / Ano.
 */
export function ProjectIndex({ locale, dict, title }: ProjectIndexProps) {
  const items = getAllProjects();

  return (
    <section className="py-24">
      <Container>
        {title ? (
          <h2 className="col-span-1 mb-12 text-h2 font-light text-black md:col-span-8 lg:col-span-12">
            {title}
          </h2>
        ) : null}
        <ol className="col-span-1 flex flex-col md:col-span-8 lg:col-span-12">
          {items.map((project) => (
            <Motion
              key={project.slug}
              as="li"
              variant="fade"
              className="border-t border-black last:border-b"
            >
              <Link
                href={localizedHref(locale, `/work/${project.slug}`)}
                className="group flex flex-col gap-y-2 py-6 md:flex-row md:items-baseline md:justify-between md:gap-x-8"
              >
                <span className="text-h3 font-light text-black group-hover:text-navy">
                  <span className="mr-4 text-meta font-normal text-stone">
                    ({String(project.order).padStart(2, "0")})
                  </span>
                  {project.name}
                </span>
                <span className="flex gap-x-8 text-meta text-stone">
                  <span>{dict.categories[project.categoryKey]}</span>
                  <span>{project.year}</span>
                </span>
              </Link>
            </Motion>
          ))}
        </ol>
      </Container>
    </section>
  );
}
