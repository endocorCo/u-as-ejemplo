import { useEffect, useState } from "react";
import { businessConfig } from "../config/business";
import { navItems } from "../lib/theme";
import { bookingHref, bookingLinkProps } from "../lib/links";
import { externalLinkProps, waLink } from "../lib/whatsapp";
import { Logo, pad2 } from "./ui";

function Announcement() {
  const items = businessConfig.announcement;
  if (items.length === 0) return null;
  return (
    <div className="bg-ink text-milk">
      <div className="wrap meta flex h-8 items-center justify-center text-[10.5px] sm:justify-between">
        {items.map((t, i) => (
          <span key={t} className={i === 0 ? "" : "hidden sm:inline"}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const items = navItems();
  const { socialMedia } = businessConfig;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <Announcement />
      <header
        className={`sticky top-0 z-50 border-b transition-colors duration-500 ${
          scrolled || open ? "border-ink/10 bg-milk/92 backdrop-blur-md" : "border-transparent bg-milk"
        }`}
      >
        <div className="wrap grid h-16 grid-cols-[1fr_auto_1fr] items-center gap-4">
          {/* izquierda: navegación (escritorio) o botón de menú (móvil) */}
          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="meta flex items-center gap-7 text-ink/75">
              {items.map((i) => (
                <li key={i.id}>
                  <a href={`#${i.id}`} className="link-u hover:text-ink">
                    {i.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <button
            type="button"
            className="meta -ml-2 flex h-11 items-center gap-2.5 px-2 text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-2.5 w-5" aria-hidden="true">
              <span
                className={`absolute left-0 h-px w-5 bg-current transition-all duration-300 ${open ? "top-1 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 h-px w-5 bg-current transition-all duration-300 ${open ? "top-1 -rotate-45" : "top-2.5"}`}
              />
            </span>
            {open ? "Cerrar" : "Menú"}
          </button>

          {/* centro: logotipo */}
          <a
            href="#inicio"
            aria-label={`${businessConfig.name}, ir al inicio`}
            onClick={() => setOpen(false)}
            className="text-ink"
          >
            <Logo className="h-[18px] sm:h-[22px]" />
          </a>

          {/* derecha */}
          <div className="flex items-center justify-end gap-6">
            {socialMedia.instagramHandle && (
              <a
                href={socialMedia.instagram || "#lookbook"}
                {...(socialMedia.instagram ? externalLinkProps : {})}
                className="meta link-u hidden text-ink/75 hover:text-ink xl:inline"
              >
                {socialMedia.instagramHandle}
              </a>
            )}
            <a
              href={bookingHref()}
              {...bookingLinkProps()}
              className="btn btn-dark !min-h-10 !px-4 !text-[11px] sm:!px-5"
            >
              Reservar
            </a>
          </div>
        </div>
      </header>

      {/* Menú móvil a pantalla completa */}
      <div
        id="menu-movil"
        className={`fixed inset-x-0 bottom-0 top-[96px] z-40 overflow-y-auto bg-ink text-milk transition-[opacity,visibility] duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Menú móvil" className="wrap flex min-h-full flex-col pb-8 pt-6">
          <ul>
            {items.map((i, idx) => (
              <li key={i.id} className="border-b border-milk/12">
                <a
                  href={`#${i.id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between py-4 font-serif text-[40px] leading-none"
                >
                  {i.label}
                  <span className="meta text-milk/45">{pad2(idx + 1)}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-auto grid gap-3 pt-10">
            <a
              href={bookingHref()}
              {...bookingLinkProps()}
              onClick={() => setOpen(false)}
              className="btn btn-light w-full"
            >
              Reservar cita
            </a>
            <a href={waLink("general")} {...externalLinkProps} className="btn w-full border border-milk/30 text-milk">
              Escribir por WhatsApp
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
