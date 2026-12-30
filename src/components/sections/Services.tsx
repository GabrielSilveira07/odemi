"use client";

import { FadeIn, SectionHead } from "@/components/ui/Reveal";
import { services } from "@/content/site";

/** Serviços em grade 2×2 sobre fundo claro: o único bloco invertido da página. */
export function Services() {
  return (
    <section id="servicos" aria-labelledby="servicos-titulo" className="bg-paper py-24 text-bg md:py-36">
      <div className="wrap">
        <SectionHead id="servicos-titulo" light label={services.label} title={services.title} em={services.em} />

        <div className="grid gap-px overflow-hidden rounded-3xl border border-paper-line bg-paper-line md:grid-cols-2">
          {services.items.map((item, i) => (
            <FadeIn key={item.title} delay={(i % 2) * 0.08} className="flex flex-col bg-paper p-8 md:p-12">
              <span className="text-[13px] text-paper-muted">0{i + 1}</span>
              <h3 className="mt-10 text-[clamp(1.75rem,2.6vw,2.25rem)] font-medium leading-[1.05] tracking-[-0.035em]">
                {item.title}
              </h3>
              <p className="mt-4 max-w-[28em] text-[16px] leading-[1.65] text-paper-muted">{item.desc}</p>
              <ul className="mt-8 flex flex-wrap gap-2">
                {item.list.map((li) => (
                  <li key={li} className="rounded-full border border-paper-line px-3.5 py-1.5 text-[13px] text-bg">
                    {li}
                  </li>
                ))}
              </ul>
            </FadeIn>
          ))}
        </div>

        <p className="mt-8 text-[14px] text-paper-muted">{services.note}</p>
      </div>
    </section>
  );
}
