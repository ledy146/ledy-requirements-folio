import { useState, type ChangeEvent, type FormEvent } from "react";
import { CircleAlert, CircleCheck, LoaderCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { profile } from "@/data/portfolio";
import { sendContactMessage, type ContactMessage } from "@/lib/email";
import { validateField, type ContactField } from "@/lib/validate-contact";

const empty: ContactMessage = { name: "", email: "", subject: "", message: "" };

const fields: {
  name: ContactField;
  label: string;
  maxLength: number;
  type?: string;
  autoComplete?: string;
  multiline?: boolean;
  wide?: boolean;
}[] = [
  { name: "name", label: "Nombre", maxLength: 100, autoComplete: "name" },
  { name: "email", label: "Correo", maxLength: 150, type: "email", autoComplete: "email" },
  { name: "subject", label: "Asunto", maxLength: 150, wide: true },
  { name: "message", label: "Mensaje", maxLength: 2000, multiline: true, wide: true },
];

const ContactForm = () => {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<ContactMessage>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const validate = (field: ContactField, value: string) =>
    setErrors((current) => ({ ...current, [field]: validateField(field, value) }));

  const onChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = event.target.name as ContactField;
    setValues({ ...values, [field]: event.target.value });
    // Si el campo ya tenía un error, se corrige mientras escribe
    if (errors[field]) validate(field, event.target.value);
    if (status === "sent") setStatus("idle");
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;

    // Campo trampa: las personas no lo ven, los bots suelen llenarlo
    if (new FormData(form).get("website")) return;

    const found = Object.fromEntries(fields.map(({ name }) => [name, validateField(name, values[name])]));
    setErrors(found);
    const firstInvalid = fields.find(({ name }) => found[name]);
    if (firstInvalid) {
      setStatus("idle");
      form.querySelector<HTMLElement>(`[name="${firstInvalid.name}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      await sendContactMessage({
        name: values.name.trim(),
        email: values.email.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
      });
      setValues(empty);
      setStatus("sent");
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <form noValidate onSubmit={onSubmit} className="relative rounded-2xl bg-card p-6 sm:p-8">
      <h3 className="text-xl font-semibold">Escríbeme un mensaje</h3>
      <p className="mt-1 text-[0.9375rem] text-muted-foreground">
        Los campos con <span className="font-semibold text-orchid">*</span> son obligatorios.
      </p>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        {fields.map((field) => {
          const error = errors[field.name];
          const id = `contacto-${field.name}`;
          const control = {
            id,
            name: field.name,
            value: values[field.name],
            maxLength: field.maxLength,
            autoComplete: field.autoComplete,
            readOnly: status === "sending",
            required: true,
            "aria-invalid": Boolean(error),
            "aria-describedby": error ? `${id}-error` : undefined,
            onChange,
            // Al salir de un campo vacío no se reclama nada: eso se revisa al enviar
            onBlur: () => values[field.name].trim() && validate(field.name, values[field.name]),
            className: cn(
              "mt-2 w-full rounded-lg border bg-background px-4 py-3 text-foreground transition-colors",
              error ? "border-destructive" : "border-input hover:border-primary",
            ),
          };
          return (
            <div key={field.name} className={cn(field.wide && "sm:col-span-2")}>
              <div className="flex items-baseline justify-between gap-3">
                <label htmlFor={id} className="font-medium">
                  {field.label}{" "}
                  <span aria-hidden className="text-orchid">
                    *
                  </span>
                </label>
                {field.multiline && (
                  <span className="text-sm tabular-nums text-muted-foreground">
                    {values[field.name].length}/{field.maxLength}
                  </span>
                )}
              </div>
              {field.multiline ? <textarea rows={5} {...control} /> : <input type={field.type ?? "text"} {...control} />}
              {error && (
                <p id={`${id}-error`} className="mt-1.5 flex gap-2 text-[0.9375rem] leading-snug text-destructive">
                  <CircleAlert aria-hidden className="mt-0.5 h-4 w-4 shrink-0" /> {error}
                </p>
              )}
            </div>
          );
        })}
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
