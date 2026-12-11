import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import FigureCaption from "./FigureCaption";

const columns = ["Backlog", "Sprint", "Terminado"];

/** Mini tablero: cada historia avanza al cumplir la DoR y la DoD. */
const ScrumFigure = () => {
  const [stories, setStories] = useState([1, 0, 0]);
  const [message, setMessage] = useState({
    title: "Mueve una historia",
    detail: "Toca una tarjeta para llevarla por el tablero.",
  });

  const advance = (index: number) => {
    const next = (stories[index] + 1) % columns.length;
    setStories(stories.map((column, i) => (i === index ? next : column)));
    setMessage(
      [
        { title: `HU-${index + 1} vuelve al backlog`, detail: "Lista para empezar de nuevo." },
        { title: `HU-${index + 1} entra al sprint`, detail: "Cumple la Definition of Ready: está clara y se puede empezar." },
        { title: `HU-${index + 1} está terminada`, detail: "Cumple la Definition of Done acordada por el equipo." },
      ][next],
    );
  };

  return (
    <>
      <div className="relative h-52">
        <div aria-hidden className="grid h-full grid-cols-3 gap-2">
          {columns.map((column) => (
            <div key={column} className="rounded-xl border border-line bg-raised pt-2 text-center text-sm font-medium text-muted-foreground">
              {column}
            </div>
          ))}
        </div>
        {stories.map((column, index) => {
          const Icon = column === 2 ? Check : ArrowRight;
          return (
            <button
              key={index}
              type="button"
              aria-label={`Historia de usuario ${index + 1}, en ${columns[column]}. Mover`}
              onClick={() => advance(index)}
              style={{
                top: 44 + index * 54,
                left: `calc(${column} * (100% + 0.5rem) / 3 + 0.4rem)`,
                width: "calc((100% - 1rem) / 3 - 0.8rem)",
              }}
              className={cn(
                "absolute flex h-11 items-center justify-between rounded-lg border-2 px-2 text-sm font-semibold transition-all duration-500 sm:px-3",
                column === 0 && "border-line bg-card hover:border-primary",
                column === 1 && "border-primary bg-card text-primary",
                column === 2 && "border-orchid bg-orchid text-background",
              )}
            >
              HU-{index + 1}
              <Icon aria-hidden className="h-4 w-4" />
            </button>
          );
        })}
      </div>
      <FigureCaption title={message.title}>{message.detail}</FigureCaption>
    </>
  );
};

export default ScrumFigure;
