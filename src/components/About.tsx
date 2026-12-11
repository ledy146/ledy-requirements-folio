import { about, facts, strengths } from "@/data/portfolio";

const About = () => (
  <section id="sobre-mi" className="bg-raised">
    <div className="shell section">
      <h2 className="section-title">Sobre mí</h2>
      <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-14">
        <div className="flex flex-col justify-between gap-10">
          <div className="max-w-[62ch] space-y-5 text-lg leading-relaxed text-muted-foreground">
            {about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <ul className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            {facts.map((fact) => (
              <li key={fact.label} className="rounded-xl border border-line p-4">
                <fact.icon aria-hidden className="h-6 w-6 text-orchid" />
                <p className="mt-3 text-xl font-semibold leading-tight">{fact.value}</p>
                <p className="mt-1 text-sm leading-snug text-muted-foreground">{fact.label}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl bg-card p-6 sm:p-8">
          <h3 className="text-xl font-semibold">Lo que aporto a un equipo</h3>
          <ul className="mt-6 space-y-6">
            {strengths.map((item) => (
              <li key={item.title} className="flex gap-4">
                <span className="icon-tile">
                  <item.icon aria-hidden className="h-6 w-6" />
                </span>
                <div>
                  <p className="font-semibold">{item.title}</p>
                  <p className="text-muted-foreground">{item.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default About;
