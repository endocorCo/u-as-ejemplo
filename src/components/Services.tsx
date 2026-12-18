import { businessConfig } from "../config/business";
import { sectionIndex } from "../lib/theme";
import { externalLinkProps, waLink } from "../lib/whatsapp";
import { DemoTag, Reveal, SectionHead, pad2 } from "./ui";

/* Menú de servicios con formato de carta impresa: tres columnas, precios
   alineados con línea punteada. Cada servicio abre WhatsApp. */
export default function Services() {
  const { services } = businessConfig;
  const categories = services.categories
    .map((c) => ({ ...c, services: c.services.filter((s) => s.enabled) }))
    .filter((c) => c.services.length > 0);
  if (categories.length === 0) return null;

  return (
    <section id="servicios" aria-labelledby="services-title" className="bg-porcelain py-24 sm:py-32">
      <div className="wrap">
        <SectionHead
          index={sectionIndex("services")}
          label="Servicios y precios"
          id="services-title"
          title={
            <>
              Menú <span className="italic">de</span> servicios
            </>
          }
          aside={
            <>
              <p className="text-[16px] leading-relaxed text-ink/70">{services.intro}</p>
              <DemoTag className="mt-4">Precios de ejemplo</DemoTag>
            </>
          }
        />

        <div
          className={`mt-16 grid gap-14 lg:mt-20 lg:gap-10 ${categories.length >= 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}
        >
          {categories.map((cat, ci) => (
            <Reveal key={cat.name} delay={ci * 120}>
              <div className="meta flex items-center justify-between border-b border-ink pb-3">
                <span>
                  {String.fromCharCode(65 + ci)}. {cat.name}
                </span>
                <span className="text-taupe">{pad2(cat.services.length)} servicios</span>
              </div>
              <ul>
                {cat.services.map((s) => (
                  <li key={s.name} className="border-b border-ink/12">
                    <a
                      href={waLink("service", { servicio: s.name.toLowerCase() })}
                      {...externalLinkProps}
                      className="group block py-5"
                      aria-label={`${s.name}, ${s.price ? (s.priceFrom ? "desde " : "") + s.price : "cotizar"}: preguntar por WhatsApp`}
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="font-serif text-[25px] leading-tight transition-colors group-hover:text-cherry sm:text-[28px]">
                          {s.name}
                        </span>
                        <span
                          aria-hidden="true"
                          className="mb-1.5 min-w-6 flex-1 border-b border-dotted border-ink/35"
                        />
                        <span className="meta shrink-0 text-[12.5px] text-ink">
                          {s.price ? (
                            <>
                              {s.priceFrom && <span className="text-taupe">Desde </span>}
                              {s.price}
                            </>
                          ) : (
                            <span className="text-taupe">Cotizar</span>
                          )}
                        </span>
                      </span>
                      <span className="mt-1.5 flex items-start justify-between gap-6 text-[14.5px] leading-relaxed text-ink/65">
                        <span>{s.description}</span>
                        {s.duration && (
                          <span className="meta shrink-0 pt-0.5 text-[10.5px] text-taupe">{s.duration}</span>
                        )}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
        {services.note && <p className="meta mt-10 text-taupe">* {services.note}</p>}
      </div>
    </section>
  );
}
