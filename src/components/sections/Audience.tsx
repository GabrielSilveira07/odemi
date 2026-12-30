"use client";

import { FadeIn, SectionHead, words } from "@/components/ui/Reveal";
import { audience } from "@/content/site";

/** Para quem: segmentos atendidos e o atrito concreto de cada um, em linhas editoriais. */
export function Audience() {
  return (
    <section id="para-quem" data-theme="light" aria-labelledby="para-quem-titulo" className="bg-marfim py-28 md:py-40">
      <div className="wrap">
        <SectionHead
          id="para-quem-titulo"
          eyebrow={audience.eyebrow}
          words={[...words(audience.title), `*${audience.titleEm}*`, ...words(audience.titleEnd)]}
          intro={audience.intro}
        />

        <ol className="border-t border-pedra">
          {audience.items.map((item, i) => (
            <li key={item.n} className="group border-b border-pedra">
              <FadeIn delay={i * 0.06} y={16} className="grid grid-cols-12 items-baseline gap-x-6 gap-y-3 py-8 md:py-10">
                <span className="col-span-2 text-[12px] font-medium tracking-[0.12em] text-latao md:col-span-1">{item.n}</span>
                <h3 className="serif-title col-span-10 text-[clamp(1.6rem,2.6vw,2.4rem)] leading-[1.1] text-tinta transition-transform duration-500 ease-out-expo md:col-span-5 md:group-hover:translate-x-2">
                  {item.segment}
                </h3>
                <p className="col-span-12 max-w-[34em] text-[15px] leading-[1.7] text-grafite md:col-span-6">
                  {item.problem}
                </p>
              </FadeIn>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
