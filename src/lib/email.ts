// Envío del formulario con EmailJS. Estos tres valores son públicos por diseño: viajan en el navegador.
// La clave pública está en EmailJS > Account > General > Public Key. Nunca pongas aquí la clave privada.
const SERVICE_ID = "service_23iymcz";
const TEMPLATE_ID = "template_1jzotfp";
const PUBLIC_KEY = "dShOYcRwjqNXY2yIR";

/** Cada campo es una variable de la plantilla: {{name}}, {{email}}, {{subject}}, {{message}}. Además se envía {{time}}. */
export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}

/** Fecha y hora de envío en Colombia, sin importar dónde esté quien escribe */
const sentAt = () =>
  `${new Intl.DateTimeFormat("es-CO", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "America/Bogota",
  }).format(new Date())} (hora de Colombia)`;

export const sendContactMessage = async (message: ContactMessage) => {
  const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: SERVICE_ID,
      template_id: TEMPLATE_ID,
      user_id: PUBLIC_KEY,
      template_params: { ...message, time: sentAt() },
    }),
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error(`EmailJS ${response.status}: ${await response.text()}`);
};
