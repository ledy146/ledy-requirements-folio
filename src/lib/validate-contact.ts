import type { ContactMessage } from "./email";

export type ContactField = keyof ContactMessage;

const rules: Record<ContactField, (value: string) => string | undefined> = {
  name: (value) => {
    if (!value) return "Escribe tu nombre.";
    if (value.length < 2 || !/\p{L}/u.test(value)) return "Escribe un nombre válido.";
  },
  email: (value) => {
    if (!value) return "Escribe tu correo para poder responderte.";
    if (!/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[^\s@.]{2,}$/.test(value)) return "Revisa el correo. Ejemplo: nombre@correo.com";
  },
  subject: (value) => {
    if (!value) return "Escribe el asunto.";
    if (value.length < 3) return "El asunto debe tener al menos 3 caracteres.";
  },
  message: (value) => {
    if (!value) return "Escribe tu mensaje.";
    if (value.length < 10) return "Cuéntame un poco más: mínimo 10 caracteres.";
  },
};

/** Devuelve el mensaje de error del campo, o undefined si es válido. */
export const validateField = (field: ContactField, value: string) => rules[field](value.trim());
