import DocDebtFigure from "@/components/figures/DocDebtFigure";
import { certifications, timeline } from "@/data/portfolio";

const Journey = () => (
  <section id="trayectoria" className="shell section">
    <h2 className="section-title">Trayectoria</h2>

    <ol className="mx-auto mt-12 max-w-3xl space-y-5">
      {timeline.map((item) => (
        <li key={item.title} className="relative flex gap-4 before:absolute before:-bottom-5 before:left-[1.4375rem] before:top-0 before:w-0.5 before:bg-line last:before:hidden sm:gap-6">
          <span className="icon-tile ring-8 ring-background">
            <item.icon aria-hidden className="h-6 w-6" />
          </span>
          <div className="min-w-0 flex-1 rounded-2xl border border-line bg-raised p-5 transition-colors hover:border-primary sm:p-6">
            <p className="flex flex-wrap justify-between gap-x-4 text-[0.9375rem]">
              <span className="font-medium text-orchid">{item.kind}</span>
              <span className="text-muted-foreground">{item.period}</span>
            </p>
            <h3 className="mt-2 text-xl font-semibold leading-snug">{item.title}</h3>
            <p className="mt-1 text-muted-foreground">{item.organization}</p>
            {item.points.length > 0 && (
              <ul className="mt-3 space-y-1.5">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>

    <div className="mt-16 grid gap-8 rounded-2xl bg-card p-6 sm:p-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14">
      <div>
        <h3 className="text-balance text-2xl font-semibold leading-tight md:text-3xl">
          Mi investigación: la deuda de documentación
        </h3>
        <p className="mt-4 text-muted-foreground">
          Propuse un modelo para medir y diagnosticar la deuda técnica de documentación en entornos de desarrollo ágil
          y despliegue continuo (CI/CD).
        </p>
        <p className="mt-4 text-muted-foreground">
          También diseñé instrumentos de auditoría y analicé artefactos para mitigar riesgos en la transferencia de
          conocimiento técnico.
        </p>
      </div>
      <DocDebtFigure />
    </div>

    <h3 className="mt-16 text-center text-2xl font-semibold">Certificaciones y cursos</h3>
    <ul className="mt-8 flex flex-wrap justify-center gap-4">
      {certifications.map((item) => (
        <li
          key={item.name}
          className="flex w-full gap-4 rounded-xl border border-line bg-raised p-5 transition-colors hover:border-primary sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.7rem)]"
        >
          <span className="icon-tile">
            <item.icon aria-hidden className="h-6 w-6" />
          </span>
          <div>
            <p className="font-semibold leading-snug">{item.name}</p>
            <p className="mt-1.5 text-[0.9375rem] text-muted-foreground">{item.issuer}</p>
            <p className="text-[0.9375rem] text-muted-foreground">{item.date}</p>
          </div>
        </li>
      ))}
    </ul>
  </section>
);

export default Journey;
