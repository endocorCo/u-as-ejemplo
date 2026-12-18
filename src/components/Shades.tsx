import { businessConfig } from "../config/business";
import { externalLinkProps, waLink } from "../lib/whatsapp";
import { sectionIndex } from "../lib/theme";
import { DemoTag, Reveal, SectionHead, pad2 } from "./ui";

/* Carta de color: tonos de temporada como barras de esmalte a todo lo ancho.
   Al tocar uno se abre WhatsApp pidiendo ese tono. */

// Decide si el texto sobre un color va claro u oscuro.
function isDark(hex: string) {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  return 0.299 * r + 0.587 * g + 0.114 * b < 150;
}

export default function Shades() {
  const { shades } = businessConfig;
  if (shades.items.length === 0) return null;
  return (
    <section id="colores" aria-labelledby="shades-title" className="pt-24 sm:pt-32">
      <SectionHead
        className="wrap"
        index={sectionIndex("shades")}
        label={`${shades.title} · ${shades.season}`}
        id="shades-title"
        title={
          <>
            {shades.title}
            <span className="italic text-taupe"> {shades.season.toLowerCase()}</span>
          </>
        }
        aside={
          <>
            <p className="text-[16px] leading-relaxed text-ink/70">{shades.intro}</p>
            <DemoTag className="mt-4">Tonos de ejemplo</DemoTag>
          </>
        }
      />

      <Reveal as="ul" className="mt-14 grid grid-cols-4 lg:mt-20 lg:flex lg:h-[62vh] lg:min-h-[460px]">
        {shades.items.map((s, i) => {
          const dark = isDark(s.hex);
          return (
            <li
              key={s.name}
              className="group min-w-0 lg:flex-1 lg:transition-[flex-grow] lg:duration-700 lg:ease-[var(--ease-out-expo)] lg:hover:flex-[2.4]"
            >
              <a
                href={waLink("shade", { tono: s.name })}
                {...externalLinkProps}
                aria-label={`Pedir el tono ${s.name} por WhatsApp`}
                className={`grain relative flex aspect-[3/4.4] h-full min-w-0 flex-col justify-between overflow-hidden p-2.5 sm:p-4 lg:aspect-auto ${dark ? "text-white" : "text-ink"}`}
                style={{ background: s.hex }}
              >
                <span className="meta relative z-10 opacity-70">N°{pad2(i + 1)}</span>
                <span className="relative z-10">
                  <span
                    lang="es"
                    className="block hyphens-auto break-words font-serif text-[16px] leading-[1.05] sm:text-[24px] lg:text-[30px]"
                  >
                    {s.name}
                  </span>
                  <span className="meta mt-1.5 block text-[9.5px] opacity-70 sm:text-[11px]">
                    {s.finish}
                    <span className="hidden lg:inline"> · {s.hex.toUpperCase()}</span>
                  </span>
                  <span className="meta mt-3 hidden opacity-0 transition-opacity duration-500 group-hover:opacity-100 lg:block">
                    Pedir este tono ↗
                  </span>
                </span>
              </a>
            </li>
          );
        })}
      </Reveal>
    </section>
  );
}
