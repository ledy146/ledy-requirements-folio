import { Fragment, useEffect, useState } from "react";
import { ClipboardCheck, Ear, LayoutTemplate, Play, Workflow } from "lucide-react";
import { cn } from "@/lib/utils";
import FigureCaption from "./FigureCaption";

const steps = [
  { icon: Ear, name: "Elicitación", detail: "Necesidades del cliente y requerimientos funcionales." },
  { icon: Workflow, name: "Modelo BPMN", detail: "El proceso general del sistema, en Bizagi." },
  { icon: LayoutTemplate, name: "Prototipo", detail: "Diseño de la interfaz de usuario." },
  { icon: ClipboardCheck, name: "Casos de prueba", detail: "Especificados por épicas de desarrollo." },
];
const last = steps.length - 1;

/** Proceso estilo BPMN: inicio, cuatro tareas y fin. Se recorre solo o tarea por tarea. */
const BpmnFigure = () => {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      if (active < last) setActive(active + 1);
      else setPlaying(false);
    }, 1100);
    return () => clearTimeout(timer);
  }, [playing, active]);

  const connector = (done: boolean) => (
    <span aria-hidden className={cn("h-0.5 min-w-1.5 flex-1 transition-colors duration-500", done ? "bg-orchid" : "bg-line")} />
  );

  return (
    <>
      <div className="flex h-52 flex-col justify-center gap-7">
        <div className="flex items-center">
          <span aria-hidden className="h-5 w-5 shrink-0 rounded-full border-2 border-orchid" />
          {steps.map((step, index) => (
            <Fragment key={step.name}>
              {connector(index <= active)}
              <button
                type="button"
                aria-label={step.name}
                aria-pressed={index === active}
                onClick={() => {
                  setPlaying(false);
                  setActive(index);
                }}
                className={cn(
                  "flex h-12 w-12 min-w-9 items-center justify-center rounded-lg border-2 bg-card transition duration-300 sm:h-16 sm:w-[4.5rem] sm:shrink-0",
                  index === active && "border-orchid bg-orchid text-background",
                  index < active && "border-orchid text-orchid",
                  index > active && "border-line text-muted-foreground hover:border-primary hover:text-foreground",
                )}
              >
                <step.icon aria-hidden className="h-6 w-6" />
              </button>
            </Fragment>
          ))}
          {connector(active === last)}
          <span
            aria-hidden
            className={cn("h-5 w-5 shrink-0 rounded-full border-4 transition-colors duration-500", active === last ? "border-orchid" : "border-line")}
          />
        </div>
        <button
          type="button"
          onClick={() => {
            setActive(0);
            setPlaying(true);
          }}
          className="inline-flex h-11 items-center gap-2 self-center rounded-full border border-line bg-card px-5 text-[0.9375rem] font-medium transition-colors hover:border-primary hover:text-primary"
        >
          <Play aria-hidden className="h-4 w-4" /> Recorrer el proceso
        </button>
      </div>
      <FigureCaption title={steps[active].name}>{steps[active].detail}</FigureCaption>
    </>
  );
};

export default BpmnFigure;
