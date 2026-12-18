/* --------------------------------------------------------------------------
   CAPA DE RESERVAS
   Hoy las citas se SOLICITAN por WhatsApp: no hay reserva confirmada ni
   disponibilidad en tiempo real. Para integrar Calendly, Fresha, Google
   Calendar u otro sistema, crea un "provider" que implemente BookingProvider
   y devuélvelo en getBookingProvider(). El componente Booking no cambia.
   -------------------------------------------------------------------------- */
import { businessConfig } from "../config/business";
import { waLink } from "./whatsapp";

export interface AppointmentRequest {
  service: string;
  day: string;
  time: string;
  firstName?: string;
  hasReference?: boolean;
}

export interface BookingProvider {
  id: string;
  submitLabel: string;
  buildRequestUrl(req: AppointmentRequest): string;
}

const whatsappProvider: BookingProvider = {
  id: "whatsapp",
  submitLabel: "Solicitar cita por WhatsApp",
  buildRequestUrl: ({ service, day, time, firstName, hasReference }) =>
    waLink("request", {
      servicio: service,
      dia: day,
      horario: time,
      nombre: firstName?.trim() ? `, soy ${firstName.trim()}` : "",
      referencia: hasReference ? "\nTengo una foto de referencia del diseño, se las comparto aquí." : "",
    }),
};

export function getBookingProvider(): BookingProvider {
  return whatsappProvider;
}

/** URL externa de reservas, si está configurada. */
export function externalBookingUrl(): string | null {
  const { bookingProvider, bookingUrl } = businessConfig.booking;
  return bookingProvider === "external" && bookingUrl ? bookingUrl : null;
}
