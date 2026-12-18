import { businessConfig } from "../config/business";
import { sectionIndex } from "../lib/theme";
import { DemoTag, Reveal, SectionHead } from "./ui";

/* Cómo reservar en tres pasos + políticas de reserva. */
export default function Process() {
  const { process } = businessConfig;
  return (
    <section aria-labelledby="process-title" className="py-24 sm:py-32">
      <div className="wrap">
        <SectionHead index={sectionIndex("process")} label="Cómo reservar" id="process-title" title={process.title} />

        <ol className="mt-16 grid gap-10 md:grid-cols-3 md:gap-6 lg:mt-20">
          {process.steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 120} className="border-t border-ink pt-5">
              <div className="flex items-start justify-between">
                <h3 className="text-[34px] leading-none sm:text-[40px]">{s.title}</h3>
                <span className="font-serif text-[clamp(4rem,8vw,7.5rem)] italic leading-[0.7] text-blush">
                  {i + 1}
                </span>
              </div>
              <p className="mt-6 max-w-xs text-[15.5px] leading-relaxed text-ink/70">{s.text}</p>
            </Reveal>
          ))}
        </ol>

        {process.policies.length > 0 && (
          <Reveal className="mt-20 bg-blush/55 p-5 sm:p-8 lg:grid lg:grid-cols-12 lg:gap-6 lg:p-10">
            <div className="lg:col-span-3">
              <p className="meta">Políticas de reserva</p>
              <DemoTag className="mt-3">Políticas de ejemplo</DemoTag>
            </div>
            <dl className="mt-6 grid gap-6 sm:grid-cols-3 lg:col-span-9 lg:mt-0">
              {process.policies.map((p) => (
                <div key={p.label} className="border-t border-ink/25 pt-4">
                  <dt className="font-serif text-[24px] italic">{p.label}</dt>
                  <dd className="mt-2 text-[14.5px] leading-relaxed text-ink/75">{p.text}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}
      </div>
    </section>
  );
}
