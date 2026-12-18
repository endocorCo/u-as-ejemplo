import { businessConfig } from "../config/business";
import { waLink, externalLinkProps } from "./whatsapp";

/** Destino de los botones "Agendar": el formulario si está activo; si no, WhatsApp. */
export function bookingHref(): string {
  return businessConfig.sections.booking ? "#reservar" : waLink("booking");
}

export function bookingLinkProps() {
  return businessConfig.sections.booking ? {} : externalLinkProps;
}
