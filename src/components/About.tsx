import { businessConfig } from "../config/business";
import { sectionIndex } from "../lib/theme";
import { DemoTag, Photo, Reveal, SectionHead, pad2 } from "./ui";

/* El estudio (historia, principios) + banda oscura de higiene. */
export default function About() {
  const { about, images, ownerName, ownerRole, hygiene, sections } = businessConfig;
  return (
    <>
      {sections.about && (
        <section id="estudio" aria-labelledby="about-title" className="py-24 sm:py-32">
          <div className="wrap">
            <SectionHead index={sectionIndex("about")} label="El estudio" id="about-title" title={about.title} />

            <div className="mt-16 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-6">
              <Reveal mode="unveil" className="lg:col-span-6">
                <Photo
                  image={images.studio}
                  shade="#D9B8AE"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="aspect-[4/5] w-full"
                />
              </Reveal>

              <div className="flex flex-col lg:col-span-5 lg:col-start-8">
                <Reveal delay={100} className="space-y-4 text-[17px] leading-relaxed text-ink/80">
                  {about.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </Reveal>
                <Reveal
                  delay={160}
                  className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-ink/15 pt-5"
                >
                  <div>
                    <p className="font-serif text-[30px] italic leading-none">{ownerName}</p>
                    <p className="meta mt-2 text-taupe">{ownerRole}</p>
                  </div>
                  <DemoTag />
                </Reveal>
                <Reveal delay={200} className="mt-12 hidden lg:mt-auto lg:block">
                  <Photo image={images.studioDetail} shade="#8E1F2F" sizes="25vw" className="aspect-[4/3] w-3/5" />
                  <p className="meta mt-2 text-taupe">Detalle del estudio</p>
                </Reveal>
              </div>
            </div>

            {about.principles.length > 0 && (
              <ol className="mt-20 grid border-t border-ink/15 md:grid-cols-3">
                {about.principles.map((p, i) => (
                  <Reveal
                    as="li"
                    key={p.title}
                    delay={i * 100}
                    className={`py-7 md:pr-8 ${i > 0 ? "border-t border-ink/15 md:border-l md:border-t-0 md:pl-8" : ""}`}
                  >
                    <p className="meta text-cherry">{pad2(i + 1)}</p>
                    <h3 className="mt-4 text-[30px] leading-tight">{p.title}</h3>
                    <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-ink/65">{p.text}</p>
                  </Reveal>
                ))}
              </ol>
            )}
          </div>
        </section>
      )}

      {sections.hygiene && hygiene.items.length > 0 && (
        <section aria-labelledby="hygiene-title" className="bg-ink py-20 text-milk sm:py-28">
          <div className="wrap grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="meta text-milk/50">Higiene y materiales</p>
              <h2
                id="hygiene-title"
                className="mt-6 font-serif text-[clamp(2.4rem,5vw,4.6rem)] leading-[0.95] tracking-[-0.03em]"
              >
                {hygiene.title}
              </h2>
              <DemoTag className="mt-6 !border-milk/35 !text-blush">Ajustar a los protocolos reales</DemoTag>
            </div>
            <ul className="grid gap-px self-end bg-milk/12 sm:grid-cols-3 lg:col-span-7">
              {hygiene.items.map((h, i) => (
                <Reveal as="li" key={h.title} delay={i * 100} className="bg-ink p-5 sm:pt-12 lg:p-6 lg:pt-16">
                  <p className="meta text-blush">✓ {pad2(i + 1)}</p>
                  <h3 className="mt-4 text-[24px] leading-tight">{h.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-milk/65">{h.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
