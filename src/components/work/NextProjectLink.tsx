import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import type { Project } from "@/data/projects";
import { localizedHref } from "@/lib/i18n/paths";
import { Container } from "@/components/layout/Container";

interface NextProjectLinkProps {
  project: Project;
  locale: Locale;
  dict: Dictionary;
}

/** Secção "Next Project" da estrutura de página de projeto (Secção 15). */
export function NextProjectLink({ project, locale, dict }: NextProjectLinkProps) {
  return (
    <section className="border-t border-black py-16">
      <Container>
        <Link
          href={localizedHref(locale, `/work/${project.slug}`)}
          className="group col-span-1 flex flex-col gap-y-2 md:col-span-8 lg:col-span-12"
        >
          <span className="text-meta text-stone">{dict.work.nextProject}</span>
          <span className="text-h2 font-light text-black group-hover:text-navy">
            {project.name}
          </span>
        </Link>
      </Container>
    </section>
  );
}
