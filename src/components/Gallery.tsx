import { useEffect, useMemo, useRef, useState } from "react";
import { businessConfig } from "../config/business";
import { sectionIndex } from "../lib/theme";
import { externalLinkProps, waLink } from "../lib/whatsapp";
import { DemoTag, InstagramIcon, Photo, Reveal, SectionHead, WhatsAppIcon, pad2 } from "./ui";

/* Lookbook: galería editorial con filtros y visor a pantalla completa.
   Todo sale de businessConfig.gallery. */

// Patrón de tamaños para la retícula (se repite cada 8 fotos).
// Con 8 fotos llena 3 filas exactas en escritorio y 6 en celular, sin huecos.
const LAYOUT = ["col-span-2 lg:row-span-2", "", "", "", "", "col-span-2", "", ""];

export default function Gallery() {
  const { gallery, socialMedia } = businessConfig;
  const [filter, setFilter] = useState<string>("Todo");
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const items = useMemo(
    () =>
      gallery.items
        .map((item, n) => ({ ...item, n: n + 1 }))
        .filter((item) => filter === "Todo" || item.tag === filter),
    [gallery.items, filter],
  );
  const filters = ["Todo", ...gallery.filters.filter((f) => gallery.items.some((i) => i.tag === f))];

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  if (gallery.items.length === 0) return null;
  const go = (dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + items.length) % items.length));
  const current = open === null ? null : items[open];

  return (
    <section id="lookbook" aria-labelledby="gallery-title" className="py-24 sm:py-32">
      <div className="wrap">
        <SectionHead
          index={sectionIndex("gallery")}
          label="Galería de trabajos"
          id="gallery-title"
          title={
            <>
              {gallery.title}
              <span className="align-top font-sans text-[0.22em] tracking-normal text-taupe">
                {" "}
                ({pad2(gallery.items.length)})
              </span>
            </>
          }
          aside={
            <>
              <p className="text-[16px] leading-relaxed text-ink/70">{gallery.intro}</p>
              <DemoTag className="mt-4">Fotos de muestra</DemoTag>
            </>
          }
        />

        {/* Filtros */}
        <div className="no-scrollbar -mx-4 mt-12 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          <div
            role="group"
            aria-label="Filtrar galería"
            className="meta flex min-w-max gap-6 border-b border-ink/15 pb-3"
          >
            {filters.map((f) => {
              const count = f === "Todo" ? gallery.items.length : gallery.items.filter((i) => i.tag === f).length;
              const on = f === filter;
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFilter(f)}
                  className={`link-u py-2 transition-colors ${on ? "is-on text-ink" : "text-taupe hover:text-ink"}`}
                >
                  {f} <span className="text-taupe">{pad2(count)}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Retícula editorial */}
        <ul className="mt-6 grid grid-flow-dense auto-rows-[60vw] grid-cols-2 gap-x-3 gap-y-6 sm:auto-rows-[44vw] sm:gap-x-4 lg:auto-rows-[clamp(240px,24vw,440px)] lg:grid-cols-4 lg:gap-x-5 lg:gap-y-8">
          {items.map((item, i) => (
            <Reveal
              as="li"
              key={item.src + item.n}
              delay={(i % 4) * 70}
              className={`min-w-0 ${LAYOUT[i % LAYOUT.length]}`}
            >
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="group flex h-full w-full flex-col text-left"
                aria-label={`Ver ${item.title} en grande`}
              >
                <span className="relative block min-h-0 flex-1 overflow-hidden">
                  <Photo
                    image={item}
                    shade={item.shade}
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="h-full w-full transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
                  />
                  <span className="meta absolute right-3 top-3 bg-milk/90 px-2 py-1 text-[10px] text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    Ver ↗
                  </span>
                </span>
                <span className="meta mt-2.5 flex items-baseline justify-between gap-3 text-[10.5px]">
                  <span className="truncate text-ink">
                    N°{pad2(item.n)} {item.title}
                  </span>
                  <span className="hidden shrink-0 text-taupe sm:inline">{item.technique}</span>
                </span>
              </button>
            </Reveal>
          ))}
        </ul>

        {(socialMedia.instagram || socialMedia.instagramHandle) && (
          <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-ink/15 pt-6 sm:flex-row sm:items-center">
            <p className="font-serif text-[26px] leading-tight sm:text-[32px]">
              Más diseños, todos los días en <span className="italic">{socialMedia.instagramHandle}</span>
            </p>
            {socialMedia.instagram && (
              <a href={socialMedia.instagram} {...externalLinkProps} className="btn btn-line">
                <InstagramIcon className="h-4 w-4" /> Ver Instagram
              </a>
            )}
          </div>
        )}
      </div>

      {/* Visor a pantalla completa */}
      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        aria-label={current ? `${current.title}, diseño N°${pad2(current.n)}` : "Visor de galería"}
        className="m-0 h-[100dvh] max-h-none w-screen max-w-none bg-ink p-0 text-milk backdrop:bg-ink"
      >
        {current && (
          <div className="grid h-full grid-rows-[auto_1fr_auto] lg:grid-cols-[1fr_400px] lg:grid-rows-[auto_1fr]">
            <div className="meta flex items-center justify-between border-b border-milk/12 px-4 py-3 sm:px-6 lg:col-span-2">
              <span>
                {pad2((open ?? 0) + 1)} / {pad2(items.length)}
              </span>
              <button type="button" onClick={() => setOpen(null)} className="link-u py-2">
                Cerrar ✕
              </button>
            </div>

            <div className="relative min-h-0 p-4 sm:p-6">
              <Photo
                image={current}
                shade={current.shade}
                label={current.title}
                sizes="70vw"
                className="h-full w-full"
              />
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Diseño anterior"
                className="meta absolute left-6 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center bg-milk text-ink hover:bg-blush sm:left-8"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Diseño siguiente"
                className="meta absolute right-6 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center bg-milk text-ink hover:bg-blush sm:right-8"
              >
                →
              </button>
            </div>

            <aside className="flex flex-col border-t border-milk/12 p-4 sm:p-6 lg:border-l lg:border-t-0 lg:p-8">
              <p className="meta text-milk/50">
                N°{pad2(current.n)} · {current.tag}
              </p>
              <h3 className="mt-3 font-serif text-[40px] leading-none lg:mt-5 lg:text-[64px]">{current.title}</h3>
              <dl className="meta mt-6 grid grid-cols-2 gap-px border border-milk/12 bg-milk/12 lg:mt-10 lg:grid-cols-1">
                {[
                  ["Técnica", current.technique],
                  ["Forma", current.shape],
                ].map(([k, v]) => (
                  <div key={k} className="bg-ink p-3">
                    <dt className="text-milk/50">{k}</dt>
                    <dd className="mt-1 text-milk">{v}</dd>
                  </div>
                ))}
              </dl>
              <a
                href={waLink("design", { servicio: current.title })}
                {...externalLinkProps}
                className="btn btn-light mt-6 lg:mt-auto"
              >
                <WhatsAppIcon className="h-4 w-4" /> Quiero este diseño
              </a>
            </aside>
          </div>
        )}
      </dialog>
    </section>
  );
}
