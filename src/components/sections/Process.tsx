"use client";

import { FadeIn, SectionHead } from "@/components/ui/Reveal";
import { processSteps } from "@/content/site";

/** Processo: quatro passos em grade, ligados por uma linha. */
export function Process() {
  return (
    <section id="processo" aria-labelledby="processo-titulo" className="py-24 md:py-36">
      <div className="wrap">
        <SectionHead id="processo-titulo" label={processSteps.label} title={processSteps.title} em={processSteps.em} />

        <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {processSteps.steps.map((s, i) => (
            <FadeIn as="li" key={s.title} delay={i * 0.08} className="relative border-t border-line pt-8">
              <span className="absolute -top-[5px] left-0 size-[9px] rounded-full bg-accent" aria-hidden />
              <span className="text-[13px] text-muted">Etapa {i + 1}</span>
              <h3 className="mt-3 text-[24px] font-medium tracking-[-0.03em] text-ink">{s.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-muted">{s.text}</p>
            </FadeIn>
          ))}
        </ol>
      </div>
    </section>
  );
}
