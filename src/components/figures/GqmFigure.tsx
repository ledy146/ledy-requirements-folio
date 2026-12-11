import { useState } from "react";
import { cn } from "@/lib/utils";
import FigureCaption from "./FigureCaption";

const levels = [
  { name: "Objetivo", detail: "Evaluar la colaboración en los eventos Scrum." },
  { name: "Preguntas", detail: "Qué se necesita saber sobre la Daily y la Sprint Review." },
  { name: "Métricas", detail: "Indicadores como FIE, TREC-P e ICCDS, con simulación de escenarios." },
];

const nodes = [
  { label: "Colaboración", level: 0, x: 50, y: 12 },
  { label: "Daily", level: 1, x: 27, y: 50 },
  { label: "Sprint Review", level: 1, x: 73, y: 50 },
  { label: "FIE", level: 2, x: 15, y: 88 },
  { label: "TREC-P", level: 2, x: 50, y: 88 },
  { label: "ICCDS", level: 2, x: 85, y: 88 },
];

const edges = nodes.flatMap((from) =>
  nodes.filter((to) => to.level === from.level + 1).map((to) => ({ from, to })),
);

/** Árbol Goal-Question-Metric: al elegir un nodo se ilumina el camino hasta su nivel. */
const GqmFigure = () => {
  const [active, setActive] = useState(0);
  return (
    <>
      <div className="relative h-52">
        <svg aria-hidden className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {edges.map(({ from, to }) => (
            <line
              key={`${from.label}-${to.label}`}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              vectorEffect="non-scaling-stroke"
              strokeWidth={2}
              className={cn("transition-[stroke] duration-500", to.level <= active ? "stroke-orchid" : "stroke-line")}
            />
          ))}
        </svg>
        {nodes.map((node) => (
          <button
            key={node.label}
            type="button"
            aria-pressed={node.level === active}
            onClick={() => setActive(node.level)}
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
            className={cn(
              "absolute h-11 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border-2 px-3.5 text-sm font-semibold transition-colors duration-300 sm:px-5",
              node.level === active && "border-orchid bg-orchid text-background",
              node.level < active && "border-orchid bg-card text-orchid",
              node.level > active && "border-line bg-card text-muted-foreground hover:border-primary hover:text-foreground",
            )}
          >
            {node.label}
          </button>
        ))}
      </div>
      <FigureCaption title={levels[active].name}>{levels[active].detail}</FigureCaption>
    </>
  );
};

export default GqmFigure;
