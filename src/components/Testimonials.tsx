import { useState } from "react";
import { businessConfig } from "../config/business";
import { sectionIndex } from "../lib/theme";
import { DemoTag, Reveal, pad2 } from "./ui";

/* Reseñas: una a la vez, en tipografía grande. Sin nombres ni fotos de clientas. */
export default function Testimonials() {
  const { testimonials } = businessConfig;
  const [i, setI] = useState(0);
  if (testimonials.length === 0) return null;
  const t = testimonials[i];
  const go = (d: 1 | -1) => setI((v) => (v + d + testimonials.length) % testimonials.length);

  return (
    <section aria-labelledby="reviews-title" className="border-y border-ink/15 bg-sand/60 py-20 sm:py-28">
      <div className="wrap">
        <div className="meta flex items-center justify-between text-taupe">
          <h2 id="reviews-title">({sectionIndex("testimonials")}) Reseñas</h2>
          <DemoTag>Reseñas ilustrativas</DemoTag>
        </div>
        <Reveal className="mx-auto mt-12 max-w-[1100px] text-center">
          <span aria-hidden="true" className="font-serif text-[90px] leading-[0.5] text-cherry">
            “
          </span>
          <blockquote
            aria-live="polite"
            className="mt-6 min-h-[3.3em] font-serif text-[clamp(1.8rem,4vw,3.6rem)] leading-[1.1] tracking-[-0.02em]"
          >
            {t.text}
          </blockquote>
          <p className="meta mt-8 text-taupe">Clienta · {t.context}</p>
        </Reveal>
        {testimonials.length > 1 && (
          <div className="meta mt-10 flex items-center justify-center gap-6">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Reseña anterior"
              className="grid h-11 w-11 place-items-center border border-ink/25 hover:bg-ink hover:text-milk"
            >
              ←
            </button>
            <span>
              {pad2(i + 1)} / {pad2(testimonials.length)}
            </span>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Reseña siguiente"
              className="grid h-11 w-11 place-items-center border border-ink/25 hover:bg-ink hover:text-milk"
            >
              →
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
