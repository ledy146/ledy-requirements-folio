import type { ComponentType } from "react";
import { Building2, Calendar, UserRound } from "lucide-react";
import BpmnFigure from "@/components/figures/BpmnFigure";
import C4Figure from "@/components/figures/C4Figure";
import GqmFigure from "@/components/figures/GqmFigure";
import ScrumFigure from "@/components/figures/ScrumFigure";
import { projects, type FigureKind } from "@/data/portfolio";

const figures: Record<FigureKind, ComponentType> = {
  bpmn: BpmnFigure,
  c4: C4Figure,
  gqm: GqmFigure,
  scrum: ScrumFigure,
};

const metaClass = "flex gap-2.5 [&>svg]:mt-0.5 [&>svg]:h-5 [&>svg]:w-5 [&>svg]:shrink-0 [&>svg]:text-primary";

const Projects = () => (
  <section id="proyectos" className="bg-raised">
    <div className="shell section">
      <h2 className="section-title">Proyectos</h2>
      <p className="mx-auto mt-4 max-w-[52ch] text-balance text-center text-lg text-muted-foreground">
        Cada proyecto lleva un diagrama ilustrativo de la técnica que apliqué. Tócalos para explorarlos.
      </p>
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {projects.map((project) => {
          const Figure = figures[project.figure];
          return (
            <article
              key={project.title}
              className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-card"
            >
              <div className="canvas-grid flex flex-col gap-4 border-b border-line bg-background px-5 pb-2 pt-6 sm:px-7">
                <Figure />
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-7">
                <h3 className="text-balance text-2xl font-semibold leading-tight">{project.title}</h3>
                <ul className="mt-4 space-y-1.5 text-[0.9375rem] text-muted-foreground">
                  <li className={metaClass}>
                    <UserRound aria-hidden /> {project.role}
                  </li>
                  <li className={metaClass}>
                    <Building2 aria-hidden /> {project.organization}
                  </li>
                  <li className={metaClass}>
                    <Calendar aria-hidden /> {project.period}
                  </li>
                </ul>
                <ul className="mb-6 mt-5 list-disc space-y-2 pl-5 marker:text-orchid">
                  {project.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <ul aria-label="Técnicas y herramientas" className="mt-auto flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li key={tag} className="rounded-md bg-accent px-2.5 py-1 text-sm font-medium text-accent-foreground">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

export default Projects;
