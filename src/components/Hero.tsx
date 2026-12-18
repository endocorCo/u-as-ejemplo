import { businessConfig } from "../config/business";
import { bookingHref, bookingLinkProps } from "../lib/links";
import { DemoTag, Photo, Reveal } from "./ui";

/* Portada a sangre: tipografía enorme a la izquierda, foto protagonista a la
   derecha con pie de foto técnico, y una franja de datos clave abajo. */
export default function Hero() {
  const { hero, images, sections, tagline } = businessConfig;
  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative">
      <div className="grid lg:min-h-[calc(100svh-96px)] lg:grid-cols-2">
        <div className="wrap flex flex-col justify-between gap-12 pb-10 pt-10 sm:pt-14 lg:mx-0 lg:max-w-none lg:pb-12 lg:pr-12">
          <p className="meta flex items-center justify-between text-taupe">
            <span>{tagline}</span>
            <span>{businessConfig.shades.season}</span>
          </p>

          <div>
            <h1
              id="hero-title"
              className="font-serif text-[clamp(4.2rem,11.5vw,11rem)] leading-[0.84] tracking-[-0.045em] text-ink"
            >
              {hero.titleLines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
              <span className="block italic text-cherry">{hero.titleItalic}</span>
            </h1>
            <div className="mt-10 grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end lg:mt-14">
              <p className="max-w-[26rem] text-[17px] leading-relaxed text-ink/75">{hero.subtitle}</p>
              <div className="flex flex-col gap-2 sm:items-end">
                <a href={bookingHref()} {...bookingLinkProps()} className="btn btn-dark">
                  {hero.primaryCta} <span aria-hidden="true">↗</span>
                </a>
                {sections.gallery && (
                  <a href="#lookbook" className="meta link-u py-2 text-ink/75 hover:text-ink">
                    {hero.secondaryCta}
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        <figure className="relative min-h-[118vw] sm:min-h-[80vw] lg:min-h-0">
          <Reveal mode="unveil" className="absolute inset-0">
            <Photo
              image={images.hero}
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-full w-full"
              shade="#E9C9C2"
            />
          </Reveal>
          <figcaption className="meta absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/45 to-transparent px-4 pb-4 pt-16 text-white sm:px-6">
            <span>{hero.caption}</span>
            <DemoTag className="!border-white/60 !text-white">Foto de muestra</DemoTag>
          </figcaption>
        </figure>
      </div>

      {hero.facts.length > 0 && (
        <dl className="wrap grid grid-cols-2 border-y border-ink/15 lg:grid-cols-4">
          {hero.facts.map((f, i) => (
            <div
              key={f.label}
              className={`py-5 pr-4 ${i % 2 === 1 ? "border-l border-ink/15 pl-4" : ""} ${i >= 2 ? "border-t border-ink/15 lg:border-t-0" : ""} ${i === 2 ? "lg:border-l lg:pl-4" : ""}`}
            >
              <dt className="meta text-taupe">{f.label}</dt>
              <dd className="mt-1.5 font-serif text-[22px] leading-tight sm:text-[26px]">{f.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}
