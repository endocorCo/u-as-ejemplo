import { businessConfig } from "../config/business";

type MessageKey = keyof typeof businessConfig.whatsappMessages;

/** Reemplaza {variables} dentro de un mensaje. */
export function fillTemplate(template: string, vars: Record<string, string> = {}): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => vars[key] ?? "");
}

/** Construye un enlace https://wa.me/NUMERO?text=MENSAJE_CODIFICADO */
export function whatsappUrl(text: string): string {
  const number = businessConfig.contact.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

/** Atajo: enlace de WhatsApp a partir de un mensaje configurado. */
export function waLink(key: MessageKey, vars?: Record<string, string>): string {
  return whatsappUrl(fillTemplate(businessConfig.whatsappMessages[key], vars));
}

/** Props comunes para todo enlace externo de WhatsApp. */
export const externalLinkProps = { target: "_blank", rel: "noopener noreferrer" } as const;
