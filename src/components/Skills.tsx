import { useState } from "react";
import { Languages } from "lucide-react";
import { cn } from "@/lib/utils";
import { languages, skillAreas, skills, type SkillArea } from "@/data/portfolio";

const Skills = () => {
  const [area, setArea] = useState<SkillArea | null>(null);
  const visible = area ? skills.filter((skill) => skill.area === area) : skills;

  return (
    <section id="habilidades" className="shell section">
      <h2 className="section-title">Habilidades</h2>
      <div role="group" aria-label="Filtrar habilidades por área" className="mt-8 flex flex-wrap justify-center gap-2">
        {[null, ...skillAreas].map((option) => (
          <button
            key={option ?? "todas"}
            type="button"
            aria-pressed={area === option}
            onClick={() => setArea(option)}
            className={cn(
              "h-11 rounded-full border px-5 font-medium transition-colors",
              area === option
                ? "border-primary bg-primary text-primary-foreground"
                : "border-line text-muted-foreground hover:border-primary hover:text-foreground",
            )}
          >
            {option ?? "Todas"}
          </button>
        ))}
      </div>

      <ul className="mt-10 flex flex-wrap justify-center gap-3">
        {visible.map((skill) => (
          <li
            key={skill.name}
            className="group flex w-[calc(50%-0.375rem)] flex-col items-center gap-3 rounded-xl border border-line bg-raised px-3 py-5 text-center transition-colors duration-300 animate-in fade-in hover:border-primary sm:w-40"
          >
            <span className="icon-tile transition-transform duration-300 group-hover:-translate-y-1">
              <skill.icon aria-hidden className="h-6 w-6" />
            </span>
            <span className="text-[0.9375rem] font-medium leading-snug">{skill.name}</span>
          </li>
        ))}
      </ul>

      <div className="mx-auto mt-10 flex max-w-2xl flex-col items-center justify-center gap-x-8 gap-y-3 rounded-2xl bg-card px-6 py-5 sm:flex-row">
        <h3 className="flex items-center gap-3 font-semibold">
          <Languages aria-hidden className="h-6 w-6 text-orchid" /> Idiomas
        </h3>
        {languages.map((language) => (
          <p key={language.name}>
            {language.name} <span className="text-muted-foreground">({language.level})</span>
          </p>
        ))}
      </div>
    </section>
  );
};

export default Skills;
