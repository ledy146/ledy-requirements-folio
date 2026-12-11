import type { FormEvent } from "react";
import { Linkedin, Mail, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { navItems, profile } from "@/data/portfolio";

const channels = [
  { icon: Mail, label: "Correo", value: profile.email, href: `mailto:${profile.email}` },
  { icon: Linkedin, label: "LinkedIn", value: profile.linkedinLabel, href: profile.linkedin },
  { icon: MapPin, label: "Ubicación", value: profile.location },
];

const fieldClass =
  "mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground transition-colors hover:border-primary";
const channelClass = "flex items-center gap-4 rounded-xl border border-line p-4";

const Contact = () => {
  // No hay servidor: el formulario arma el mensaje y lo abre en el correo del visitante
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(String(data.get("asunto")));
    const body = encodeURIComponent(`${data.get("mensaje")}\n\n${data.get("nombre")}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <section id="contacto" className="bg-raised">
        <div className="shell section">
          <h2 className="section-title">Hablemos</h2>
          <p className="mx-auto mt-4 max-w-[48ch] text-balance text-center text-lg text-muted-foreground">
            ¿Tienes una oportunidad o un proyecto por definir? Cuéntame. Referencias profesionales disponibles a
            solicitud.
          </p>
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <ul className="space-y-3">
              {channels.map((channel) => {
                const content = (
                  <>
                    <span className="icon-tile">
                      <channel.icon aria-hidden className="h-6 w-6" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.9375rem] text-muted-foreground">{channel.label}</span>
                      <span className="block break-words font-semibold">{channel.value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={channel.label}>
                    {channel.href ? (
                      <a
                        href={channel.href}
                        className={`${channelClass} transition-colors hover:border-primary`}
                        {...(channel.href.startsWith("https") && { target: "_blank", rel: "noreferrer" })}
                      >
                        {content}
                      </a>
                    ) : (
                      <div className={channelClass}>{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            <form onSubmit={onSubmit} className="rounded-2xl bg-card p-6 sm:p-8">
              <h3 className="text-xl font-semibold">Escríbeme un mensaje</h3>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <label className="font-medium">
                  Nombre
                  <input name="nombre" required autoComplete="name" className={fieldClass} />
                </label>
                <label className="font-medium">
                  Asunto
                  <input name="asunto" required className={fieldClass} />
                </label>
                <label className="font-medium sm:col-span-2">
                  Mensaje
                  <textarea name="mensaje" required rows={5} className={fieldClass} />
                </label>
              </div>
              <Button type="submit" size="lg" className="mt-5 h-12 w-full text-base">
                <Send aria-hidden /> Continuar en mi correo
              </Button>
              <p className="mt-3 text-[0.9375rem] text-muted-foreground">
                Se abrirá tu aplicación de correo con el mensaje listo para enviar.
              </p>
            </form>
          </div>
        </div>
      </section>
      <footer className="border-t border-line">
        <div className="shell flex flex-col items-center justify-between gap-4 py-8 text-[0.9375rem] text-muted-foreground lg:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.fullName}
          </p>
          <ul className="flex flex-wrap justify-center gap-x-6">
            {navItems.slice(1).map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="inline-block py-2 transition-colors hover:text-primary">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </>
  );
};

export default Contact;
