import { useState, type FormEvent } from "react";
import { CircleAlert, CircleCheck, LoaderCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/portfolio";
import { sendContactMessage } from "@/lib/email";

const fieldClass =
  "mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground transition-colors hover:border-primary";

const ContactForm = () => {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (field: string) => String(data.get(field) ?? "").trim();

    // Campo trampa: las personas no lo ven, los bots suelen llenarlo
    if (value("website")) return;

    setStatus("sending");
    try {
      await sendContactMessage({
        name: value("name"),
        email: value("email"),
        subject: value("subject"),
        message: value("message"),
      });
      form.reset();
      setStatus("sent");
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <form onSubmit={onSubmit} className="relative rounded-2xl bg-card p-6 sm:p-8">
      <h3 className="text-xl font-semibold">Escríbeme un mensaje</h3>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <label className="font-medium">
          Nombre
          <input name="name" required maxLength={100} autoComplete="name" className={fieldClass} />
        </label>
        <label className="font-medium">
          Correo
          <input name="email" type="email" required maxLength={150} autoComplete="email" className={fieldClass} />
        </label>
        <label className="font-medium sm:col-span-2">
          Asunto
          <input name="subject" required maxLength={150} className={fieldClass} />
        </label>
        <label className="font-medium sm:col-span-2">
          Mensaje
          <textarea name="message" required maxLength={5000} rows={5} className={fieldClass} />
        </label>
      </div>
      <div aria-hidden className="absolute h-px w-px overflow-hidden opacity-0">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <Button type="submit" size="lg" disabled={status === "sending"} className="mt-5 h-12 w-full text-base">
        {status === "sending" ? (
          <>
            <LoaderCircle aria-hidden className="animate-spin" /> Enviando
          </>
        ) : (
          <>
            <Send aria-hidden /> Enviar mensaje
          </>
        )}
      </Button>
      <div role="status" className="mt-4 min-h-[3.25rem]">
        {status === "sent" && (
          <p className="flex gap-2.5">
            <CircleCheck aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            Mensaje enviado. Te responderé al correo que dejaste.
          </p>
        )}
        {status === "error" && (
          <p className="flex gap-2.5">
            <CircleAlert aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
            <span>
              No se pudo enviar. Inténtalo de nuevo o escríbeme a{" "}
              <a href={`mailto:${profile.email}`} className="break-words font-medium text-primary underline underline-offset-4">
                {profile.email}
              </a>
              .
            </span>
          </p>
        )}
      </div>
    </form>
  );
};

export default ContactForm;
