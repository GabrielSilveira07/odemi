"use client";

import { FadeIn, SectionHead } from "@/components/ui/Reveal";
import { audience } from "@/content/site";

/** Para quem: segmentos e o atrito de cada um, em linhas. */
export function Audience() {
  return (
    <section id="para-quem" aria-labelledby="para-quem-titulo" className="border-t border-line py-24 md:py-36">
      <div className="wrap grid gap-x-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <SectionHead id="para-quem-titulo" label={audience.label} title={audience.title} em={audience.em} className="lg:mb-0" />
        <ul className="border-t border-line">
          {audience.items.map((item, i) => (
            <FadeIn as="li" key={item.segment} delay={i * 0.05} className="grid gap-1 border-b border-line py-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] sm:gap-6">
              <h3 className="text-[19px] font-medium tracking-[-0.02em] text-ink">{item.segment}</h3>
              <p className="text-[15px] leading-[1.6] text-muted">{item.problem}</p>
            </FadeIn>
          ))}
        </ul>
      </div>
    </section>
  );
}
