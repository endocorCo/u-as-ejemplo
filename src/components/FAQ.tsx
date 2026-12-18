import { useId, useState } from "react";
import { businessConfig } from "../config/business";
import { sectionIndex } from "../lib/theme";
import { externalLinkProps, waLink } from "../lib/whatsapp";
import { Reveal, pad2 } from "./ui";

export default function FAQ() {
  const { faq } = businessConfig;
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();
  if (faq.length === 0) return null;

  return (
    <section id="preguntas" aria-labelledby="faq-title" className="py-24 sm:py-32">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="meta border-t border-ink/15 pt-3 text-taupe">({sectionIndex("faq")}) Preguntas frecuentes</p>
          <h2 id="faq-title" className="h-section mt-10">
            Antes <span className="italic">de</span> venir
          </h2>
          <a href={waLink("general")} {...externalLinkProps} className="meta link-u mt-8 inline-block py-2">
            Otra pregunta por WhatsApp ↗
          </a>
        </div>

        <Reveal className="lg:col-span-7 lg:col-start-6">
          <ul className="border-t border-ink">
            {faq.map((item, i) => {
              const isOpen = open === i;
              const btnId = `${baseId}-q${i}`;
              const panelId = `${baseId}-a${i}`;
              return (
                <li key={item.q} className="border-b border-ink/15">
                  <h3 className="font-sans">
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="grid w-full grid-cols-[2.5rem_1fr_auto] items-baseline gap-2 py-5 text-left"
                    >
                      <span className="meta text-taupe">{pad2(i + 1)}</span>
                      <span className="text-[18px] font-medium leading-snug sm:text-[20px]">{item.q}</span>
                      <span
                        aria-hidden="true"
                        className={`meta text-[16px] transition-transform duration-500 ${isOpen ? "rotate-45" : ""}`}
                      >
                        +
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out-expo)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="overflow-hidden" inert={!isOpen}>
                      <p className="max-w-2xl pb-6 pl-[2.5rem] pr-8 text-[15.5px] leading-relaxed text-ink/70">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
