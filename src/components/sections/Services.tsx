"use client";

import { FadeIn, SectionHead, words } from "@/components/ui/Reveal";
import { services } from "@/content/site";

/**
 * Serviços em linhas editoriais: nome à esquerda, descrição e entregas à direita.
 * Sem cards, sem ilustração: a tipografia e o filete fazem a hierarquia.
 */
export function Services() {
  return (
    <section id="servicos" data-theme="light" aria-labelledby="servicos-titulo" className="bg-marfim-2 py-28 md:py-40">
      <div className="wrap">
        <SectionHead
          id="servicos-titulo"
          eyebrow={services.eyebrow}
          words={[...words(services.title), ...words(services.titleEm).map((w) => `*${w}*`)]}
          intro={services.intro}
        />

        <div className="border-t border-tinta/80">
          {services.items.map((item, i) => (
            <FadeIn key={item.n} delay={i * 0.08} y={20}>
              <article className="grid grid-cols-12 gap-x-6 gap-y-8 border-b border-pedra py-12 md:py-16">
                <div className="col-span-12 flex items-baseline gap-5 lg:col-span-5">
                  <span className="text-[12px] font-medium tracking-[0.12em] text-latao">{item.n}</span>
                  <h3 className="serif-title text-[clamp(2.2rem,4vw,3.75rem)] leading-[1] text-tinta">{item.title}</h3>
                </div>

                <div className="col-span-12 lg:col-span-6 lg:col-start-7">
                  <p className="max-w-[30em] text-[17px] leading-[1.7] text-grafite">{item.desc}</p>
                  <ul className="mt-8 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                    {item.list.map((li) => (
                      <li key={li} className="flex items-center gap-3 border-t border-pedra/70 py-3 text-[14px] text-tinta">
                        <span className="h-px w-3 flex-none bg-latao" aria-hidden />
                        {li}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn>
          <p className="mt-10 font-serif text-lg italic text-muted">{services.note}</p>
        </FadeIn>
      </div>
    </section>
  );
}
