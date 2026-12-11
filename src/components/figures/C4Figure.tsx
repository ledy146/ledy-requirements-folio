import { useState } from "react";
import { Box, Boxes, Code, Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import FigureCaption from "./FigureCaption";

const levels = [
  { icon: Globe, name: "Contexto", detail: "El sistema, quiénes lo usan y con qué otros sistemas se relaciona." },
  { icon: Boxes, name: "Contenedores", detail: "Las aplicaciones y bases de datos que lo forman." },
  { icon: Box, name: "Componentes", detail: "Las piezas dentro de cada contenedor y sus responsabilidades." },
  { icon: Code, name: "Código", detail: "El detalle de implementación de un componente." },
];

/** Los cuatro niveles del Modelo C4, uno dentro de otro. */
const C4Figure = () => {
  const [active, setActive] = useState(0);
  return (
    <>
      <div className="relative h-52">
        {levels.map((level, index) => (
          <button
            key={level.name}
            type="button"
            aria-pressed={index === active}
            onClick={() => setActive(index)}
            style={{ top: index * 44, bottom: index * 10, left: `${index * 6}%`, right: `${index * 6}%` }}
            className={cn(
              "absolute flex items-start gap-2 rounded-xl border-2 px-3 pt-2 text-left text-[0.9375rem] font-medium transition-colors duration-300",
              index === active
                ? "border-orchid bg-orchid text-background"
                : "border-line bg-card text-muted-foreground hover:border-primary hover:text-foreground",
            )}
          >
            <level.icon aria-hidden className="mt-0.5 h-5 w-5 shrink-0" /> {level.name}
          </button>
        ))}
      </div>
      <FigureCaption title={levels[active].name}>{levels[active].detail}</FigureCaption>
    </>
  );
};

export default C4Figure;
