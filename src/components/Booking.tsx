import { useMemo, useState } from "react";
import { businessConfig } from "../config/business";
import { externalBookingUrl, getBookingProvider } from "../lib/booking";
import { sectionIndex } from "../lib/theme";
import { externalLinkProps, waLink } from "../lib/whatsapp";
import { DemoTag, Reveal, WhatsAppIcon } from "./ui";

/* Solicitud de cita: la clienta elige servicio, día y horario de preferencia
   y se abre WhatsApp con el mensaje listo. NO es una reserva confirmada ni
   disponibilidad en tiempo real. Ver src/lib/booking.ts para integrar un
   sistema de reservas. */

const NOT_SURE = "Aún no sé, quiero asesoría";

function Options({
  name,
  legend,
  step,
  options,
  value,
  onChange,
}: {
  name: string;
  legend: string;
  step: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <fieldset className="min-w-0 border-0 p-0">
      <legend className="meta flex w-full justify-between p-0 text-taupe">
        <span>
          {step} {legend}
        </span>
        {value && <span className="text-ink">{value}</span>}
      </legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((opt) => {
          const id = `${name}-${opt}`.replace(/\s+/g, "-").toLowerCase();
          const checked = value === opt;
          return (
            <label
              key={opt}
              htmlFor={id}
              className={`cursor-pointer border px-4 py-3 text-[14.5px] transition-colors duration-200 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-cherry ${
                checked ? "border-ink bg-ink text-milk" : "border-ink/20 hover:border-ink"
              }`}
            >
              <input
                id={id}
                type="radio"
                name={name}
                value={opt}
                checked={checked}
                onChange={() => onChange(opt)}
                className="sr-only"
              />
              {opt}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export default function Booking() {
  const { services, booking, contact, location, hours } = businessConfig;
  const provider = getBookingProvider();
  const externalUrl = externalBookingUrl();
  const groups = services.categories
    .map((c) => ({ name: c.name, items: c.services.filter((s) => s.enabled).map((s) => s.name) }))
    .filter((g) => g.items.length > 0);

  const [service, setService] = useState("");
  const [day, setDay] = useState("");
  const [time, setTime] = useState("");
  const [firstName, setFirstName] = useState("");
  const [hasReference, setHasReference] = useState(false);
  const [opened, setOpened] = useState(false);

  const ready = Boolean(service && day && time);
  const href = useMemo(
    () => (ready ? provider.buildRequestUrl({ service, day, time, firstName, hasReference }) : undefined),
    [ready, provider, service, day, time, firstName, hasReference],
  );
  const address = [location.address, location.neighborhood, location.city, location.state].filter(Boolean).join(", ");

  return (
    <section id="reservar" aria-labelledby="booking-title" className="bg-blush/45 py-24 sm:py-32">
      <div className="wrap">
        <p className="meta border-t border-ink/20 pt-3 text-ink/60">({sectionIndex("booking")}) Reservar</p>

        <div className="mt-10 grid gap-14 lg:mt-14 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <h2 id="booking-title" className="h-section">
              Reserva <span className="italic">tu</span> cita
            </h2>
            <p className="mt-6 max-w-sm text-[16px] leading-relaxed text-ink/70">
              Elige tus preferencias y se abre WhatsApp con tu solicitud lista. Te respondemos con la disponibilidad
              para confirmar.
            </p>

            <dl className="mt-12 max-w-md divide-y divide-ink/15 border-y border-ink/15 text-[15px]">
              <div className="grid grid-cols-[5.5rem_1fr] gap-3 py-4 sm:grid-cols-[7rem_1fr] sm:gap-4">
                <dt className="meta pt-1 text-taupe">Dirección</dt>
                <dd>
                  {address ? (
                    location.mapUrl ? (
                      <a href={location.mapUrl} {...externalLinkProps} className="link-u">
                        {address}
                      </a>
                    ) : (
                      address
                    )
                  ) : (
                    <>
                      Se comparte al confirmar tu cita. <DemoTag className="mt-2">Por configurar</DemoTag>
                    </>
                  )}
                  {location.reference && <span className="mt-1 block text-taupe">{location.reference}</span>}
                  <a
                    href={waLink("location")}
                    {...externalLinkProps}
                    className="meta link-u mt-2 inline-block py-1 text-ink/70"
                  >
                    Pedir ubicación ↗
                  </a>
                </dd>
              </div>
              {hours.length > 0 && (
                <div className="grid grid-cols-[5.5rem_1fr] gap-3 py-4 sm:grid-cols-[7rem_1fr] sm:gap-4">
                  <dt className="meta pt-1 text-taupe">Horario</dt>
                  <dd>
                    <ul className="space-y-1.5">
                      {hours.map((h) => (
                        <li key={h.days} className="flex justify-between gap-4">
                          <span>{h.days}</span>
                          <span
                            className={`meta whitespace-nowrap pt-1 ${h.time.toLowerCase() === "cerrado" ? "text-taupe" : ""}`}
                          >
                            {h.time}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              )}
              <div className="grid grid-cols-[5.5rem_1fr] gap-3 py-4 sm:grid-cols-[7rem_1fr] sm:gap-4">
                <dt className="meta pt-1 text-taupe">Contacto</dt>
                <dd className="space-y-1">
                  <a href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`} className="link-u block w-fit">
                    {contact.phone}
                  </a>
                  {contact.email && (
                    <a href={`mailto:${contact.email}`} className="link-u block w-fit break-all">
                      {contact.email}
                    </a>
                  )}
                </dd>
              </div>
            </dl>
          </div>

          <Reveal className="lg:col-span-6 lg:col-start-7">
            <form
              className="bg-porcelain p-5 sm:p-8 lg:p-10"
              onSubmit={(e) => e.preventDefault()}
              aria-describedby="booking-note"
            >
              <div className="space-y-8">
                <div>
                  <label htmlFor="servicio" className="meta flex justify-between text-taupe">
                    <span>01 Servicio</span>
                  </label>
                  <select
                    id="servicio"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="field mt-3 appearance-none bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%2210%22%20height=%226%22%20fill=%22none%22%20stroke=%22%231E1714%22%20stroke-width=%221.4%22%3E%3Cpath%20d=%22M1%201l4%204%204-4%22/%3E%3C/svg%3E')] bg-[right_1rem_center] bg-no-repeat pr-10"
                  >
                    <option value="" disabled>
                      Elige un servicio
                    </option>
                    {groups.map((g) => (
                      <optgroup key={g.name} label={g.name}>
                        {g.items.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                    <option value={NOT_SURE}>{NOT_SURE}</option>
                  </select>
                </div>

                <Options
                  name="dia"
                  step="02"
                  legend="Día"
                  options={[...booking.preferredDays, "Cualquiera"]}
                  value={day}
                  onChange={setDay}
                />
                <Options
                  name="horario"
                  step="03"
                  legend="Horario"
                  options={[...booking.preferredTimes, "Cualquiera"]}
                  value={time}
                  onChange={setTime}
                />

                <div className="grid gap-4 sm:grid-cols-2 sm:items-end">
                  <div>
                    <label htmlFor="nombre" className="meta text-taupe">
                      04 Tu nombre (opcional)
                    </label>
                    <input
                      id="nombre"
                      type="text"
                      autoComplete="given-name"
                      maxLength={40}
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="Solo tu nombre"
                      className="field mt-3"
                    />
                  </div>
                  <label className="flex min-h-[52px] cursor-pointer items-center gap-3 border border-ink/20 px-4 text-[14.5px] hover:border-ink has-[:checked]:border-ink has-[:checked]:bg-blush/50">
                    <input
                      type="checkbox"
                      checked={hasReference}
                      onChange={(e) => setHasReference(e.target.checked)}
                      className="h-[18px] w-[18px] accent-[var(--brand-ink)]"
                    />
                    Tengo foto de referencia
                  </label>
                </div>
              </div>

              <div className="mt-10">
                {ready && href ? (
                  <a
                    href={href}
                    {...externalLinkProps}
                    onClick={() => setOpened(true)}
                    className="btn btn-dark w-full !min-h-14"
                  >
                    <WhatsAppIcon className="h-4 w-4" /> {provider.submitLabel}
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="btn w-full !min-h-14 cursor-not-allowed bg-ink/10 text-ink/45"
                  >
                    Elige servicio, día y horario
                  </button>
                )}
                {externalUrl && (
                  <a href={externalUrl} {...externalLinkProps} className="btn btn-line mt-2 w-full">
                    Ver agenda en línea
                  </a>
                )}
                <p aria-live="polite" className="mt-4 min-h-5 text-center text-[14px]">
                  {opened && "Se abrió WhatsApp con tu solicitud. Envíala para que podamos confirmar."}
                </p>
                <p id="booking-note" className="meta mt-2 text-[10.5px] leading-relaxed text-taupe">
                  Esto es una solicitud, no una cita confirmada. Tu lugar queda apartado cuando el estudio te confirma.
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
