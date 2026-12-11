import { useState } from "react";
import { Code, FileCheck2, FileX2, FlaskConical, Hammer, Rocket } from "lucide-react";
import { cn } from "@/lib/utils";

const stages = [
  { icon: Code, name: "Código" },
  { icon: Hammer, name: "Build" },
  { icon: FlaskConical, name: "Pruebas" },
  { icon: Rocket, name: "Despliegue" },
];

/** Ilustra el concepto: cada etapa sin documentar suma deuda. No es el modelo de la investigación. */
const DocDebtFigure = () => {
  const [documented, setDocumented] = useState([true, false, false, false]);
  const missing = documented.filter((done) => !done).length;
  const message = [
    "Sin deuda: todo el proceso está documentado.",
    "Poca deuda: queda una etapa que solo conoce quien la hizo.",
    "La deuda crece: la mitad del proceso depende de la memoria del equipo.",
    "Deuda alta: transferir el conocimiento ya es un riesgo.",
    "Deuda total: nada del proceso está documentado.",
  ][missing];

  return (
    <div>
      <p className="font-medium">Un ejemplo sencillo: toca cada etapa para documentarla</p>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stages.map((stage, index) => {
          const done = documented[index];
          const StatusIcon = done ? FileCheck2 : FileX2;
          return (
            <button
              key={stage.name}
              type="button"
              aria-pressed={done}
              aria-label={`${stage.name}: documentada`}
              onClick={() => setDocumented(documented.map((value, i) => (i === index ? !value : value)))}
              className={cn(
                "flex flex-col items-center gap-2 rounded-xl border-2 px-2 py-4 transition-colors duration-300",
                done ? "border-primary bg-primary/15" : "border-dashed border-line text-muted-foreground hover:border-primary",
              )}
            >
              <stage.icon aria-hidden className={cn("h-7 w-7", done && "text-primary")} />
              <span className="text-[0.9375rem] font-medium">{stage.name}</span>
              <span className="flex items-center gap-1 text-[0.8125rem]">
                <StatusIcon aria-hidden className="h-4 w-4" /> {done ? "Al día" : "Sin docs"}
              </span>
            </button>
          );
        })}
      </div>
      <div aria-hidden className="mt-5 h-3 overflow-hidden rounded-full bg-background">
        <div
          className="h-full origin-left rounded-full bg-orchid transition-transform duration-500"
          style={{ transform: `scaleX(${missing / stages.length})` }}
        />
      </div>
      <p aria-live="polite" className="mt-3 min-h-[3.25rem] text-muted-foreground">
        {message}
      </p>
    </div>
  );
};

export default DocDebtFigure;
