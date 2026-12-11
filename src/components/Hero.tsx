import { useState, type PointerEvent } from "react";
import { Download, Linkedin, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import profileImage from "@/assets/profile-image.jpg";
import { practices, profile } from "@/data/portfolio";

const Hero = () => {
  const [active, setActive] = useState(0);

  // Los nodos se desplazan levemente hacia el cursor
  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const { currentTarget: section, clientX, clientY } = event;
    const box = section.getBoundingClientRect();
    section.style.setProperty("--px", `${((clientX - box.left) / box.width - 0.5) * 16}px`);
    section.style.setProperty("--py", `${((clientY - box.top) / box.height - 0.5) * 16}px`);
  };

  return (
    <section id="inicio" className="canvas-grid" onPointerMove={onPointerMove}>
      <div className="shell flex flex-col items-center pb-16 pt-8 text-center md:pb-20">
        <div className="relative h-64 w-full max-w-3xl sm:h-72">
          <svg aria-hidden className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            {practices.map((node, index) => (
              <line
                key={node.name}
                x1={50}
                y1={50}
                x2={node.x}
                y2={node.y}
                vectorEffect="non-scaling-stroke"
                strokeWidth={2}
                className={cn("transition-[stroke] duration-300", index === active ? "stroke-orchid" : "stroke-line")}
              />
            ))}
          </svg>
          <img
            src={profileImage}
            alt={`Retrato de ${profile.name}`}
            width={512}
            height={512}
            className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-primary object-cover sm:h-48 sm:w-48"
          />
          {practices.map((node, index) => (
            <div
              key={node.name}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
            >
              <button
                type="button"
                aria-pressed={index === active}
                aria-label={node.name}
                onClick={() => setActive(index)}
                onPointerEnter={(event) => event.pointerType === "mouse" && setActive(index)}
                className={cn(
                  "node flex h-12 items-center gap-2 rounded-xl border-2 px-3 font-medium sm:px-4",
                  index === active ? "border-orchid bg-orchid text-background" : "border-line bg-card",
                )}
              >
                <node.icon aria-hidden className="h-5 w-5" />
                <span className="hidden sm:inline">{node.name}</span>
              </button>
            </div>
          ))}
        </div>
        <p
          aria-live="polite"
          className="mt-4 min-h-[2.75rem] max-w-sm text-[0.9375rem] leading-snug text-muted-foreground sm:min-h-0 sm:max-w-none"
        >
          <strong className="font-semibold text-orchid">{practices[active].name}.</strong> {practices[active].detail}
        </p>

        <h1 className="mt-7 text-5xl font-semibold leading-none tracking-tight sm:text-7xl">{profile.name}</h1>
        <p className="mt-4 text-xl font-medium text-primary md:text-2xl">{profile.role}</p>
        <p className="mt-4 max-w-[46ch] text-balance text-lg text-muted-foreground">{profile.statement}</p>

        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Button asChild size="lg" className="h-12 text-base">
            <a href="#contacto">
              <Mail aria-hidden /> Hablemos
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-12 text-base">
            <a href={profile.cv} download>
              <Download aria-hidden /> Descargar CV
            </a>
          </Button>
        </div>
        <p className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-muted-foreground">
          <span className="flex items-center gap-2">
            <MapPin aria-hidden className="h-5 w-5" /> {profile.location}
          </span>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 py-2 transition-colors hover:text-primary"
          >
            <Linkedin aria-hidden className="h-5 w-5" /> LinkedIn
          </a>
        </p>
      </div>
    </section>
  );
};

export default Hero;
