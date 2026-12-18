import { useEffect, useRef, useState } from "react";
import { businessConfig } from "../config/business";
import { navItems } from "../lib/theme";
import { bookingHref, bookingLinkProps } from "../lib/links";
import { externalLinkProps, waLink } from "../lib/whatsapp";
import { FacebookIcon, InstagramIcon, Logo, Photo, Reveal, TikTokIcon } from "./ui";

function PrivacyDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="privacy-title"
      className="m-auto w-[min(92vw,40rem)] bg-milk p-0 text-ink backdrop:bg-ink/60"
    >
      <div className="p-6 sm:p-10">
        <div className="flex items-start justify-between gap-6">
          <h2 id="privacy-title" className="text-[36px] leading-none">
            Aviso de privacidad
          </h2>
          <button type="button" onClick={onClose} className="meta link-u py-2">
            Cerrar ✕
          </button>
        </div>
        <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-ink/75">
          {businessConfig.privacy.text.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </dialog>
  );
}

/* CTA final a sangre + footer con el logotipo gigante. */
export default function Footer() {
  const { name, tagline, contact, location, socialMedia, privacy, sections, images, hours } = businessConfig;
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const year = new Date().getFullYear();
  const place = [location.city, location.state].filter(Boolean).join(", ");
  const socials = [
    socialMedia.instagram && { href: socialMedia.instagram, label: "Instagram", Icon: InstagramIcon },
    socialMedia.tiktok && { href: socialMedia.tiktok, label: "TikTok", Icon: TikTokIcon },
    socialMedia.facebook && { href: socialMedia.facebook, label: "Facebook", Icon: FacebookIcon },
  ].filter(Boolean) as { href: string; label: string; Icon: typeof InstagramIcon }[];

  return (
    <footer className="bg-ink text-milk">
      {sections.finalCta && (
        <section aria-labelledby="cta-title" className="grid border-b border-milk/12 lg:grid-cols-2">
          <div className="wrap flex flex-col justify-between gap-12 py-16 sm:py-20 lg:mx-0 lg:max-w-none">
            <p className="meta text-milk/50">Próxima cita</p>
            <div>
              <h2
                id="cta-title"
                className="font-serif text-[clamp(3.2rem,8vw,7.5rem)] leading-[0.88] tracking-[-0.04em]"
              >
                Tus manos,
                <span className="block italic text-blush">en buenas manos.</span>
              </h2>
              <div className="mt-10 flex flex-wrap items-center gap-6">
                <a href={bookingHref()} {...bookingLinkProps()} className="btn btn-light">
                  Reservar cita ↗
                </a>
                <a
                  href={waLink("general")}
                  {...externalLinkProps}
                  className="meta link-u py-2 text-milk/75 hover:text-milk"
                >
                  O escríbenos por WhatsApp
                </a>
              </div>
            </div>
          </div>
          <Reveal mode="unveil" className="hidden lg:block">
            <Photo image={images.finalCta} shade="#5B2A33" sizes="50vw" className="h-full min-h-[560px] w-full" />
          </Reveal>
        </section>
      )}

      <div
        id={sections.booking ? undefined : "reservar"}
        className="wrap grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-12"
      >
        <div className="lg:col-span-3">
          <p className="meta text-milk/50">
            {name} · {tagline}
          </p>
          <p className="mt-4 max-w-xs font-serif text-[26px] leading-tight">
            Manicura, pedicura y nail art, con cita y sin prisas.
          </p>
        </div>
        <nav aria-label="Pie de página" className="lg:col-span-2 lg:col-start-5">
          <p className="meta text-milk/50">Índice</p>
          <ul className="mt-4 space-y-2 text-[15px]">
            {navItems().map((i) => (
              <li key={i.id}>
                <a href={`#${i.id}`} className="link-u">
                  {i.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="lg:col-span-3">
          <p className="meta text-milk/50">Contacto</p>
          <ul className="mt-4 space-y-2 text-[15px]">
            <li>
              <a href={waLink("general")} {...externalLinkProps} className="link-u">
                WhatsApp {contact.phone}
              </a>
            </li>
            {contact.email && (
              <li>
                <a href={`mailto:${contact.email}`} className="link-u break-all">
                  {contact.email}
                </a>
              </li>
            )}
            {place && <li className="text-milk/70">{place}</li>}
          </ul>
          {socials.length > 0 && (
            <ul className="mt-5 flex gap-2">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...externalLinkProps}
                    aria-label={label}
                    className="grid h-11 w-11 place-items-center border border-milk/25 transition hover:bg-milk hover:text-ink"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        {hours.length > 0 && (
          <div className="lg:col-span-3">
            <p className="meta text-milk/50">Horario</p>
            <ul className="mt-4 space-y-2 text-[15px]">
              {hours.map((h) => (
                <li key={h.days} className="flex justify-between gap-4">
                  <span className="text-milk/70">{h.days}</span>
                  <span>{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Logotipo gigante */}
      <div className="wrap pb-2">
        <Logo variant="display" className="w-full text-milk" />
      </div>

      <div className="wrap meta flex flex-col gap-3 border-t border-milk/12 py-5 text-[10.5px] text-milk/50 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {name}. Todos los derechos reservados.
        </p>
        {businessConfig.demoMode && <p>Sitio de demostración · Datos y precios de ejemplo</p>}
        {privacy.url ? (
          <a href={privacy.url} {...externalLinkProps} className="link-u w-fit">
            Aviso de privacidad
          </a>
        ) : (
          <button type="button" onClick={() => setPrivacyOpen(true)} className="link-u meta w-fit text-left">
            Aviso de privacidad
          </button>
        )}
      </div>
      <PrivacyDialog open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </footer>
  );
}
