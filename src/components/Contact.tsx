import { Linkedin, Mail, MapPin } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { navItems, profile } from "@/data/portfolio";

const channels = [
  { icon: Mail, label: "Correo", value: profile.email, href: `mailto:${profile.email}` },
  { icon: Linkedin, label: "LinkedIn", value: profile.linkedinLabel, href: profile.linkedin },
  { icon: MapPin, label: "Ubicación", value: profile.location },
];

const channelClass = "flex items-center gap-4 rounded-xl border border-line p-4";

const Contact = () => {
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

            <ContactForm />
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
