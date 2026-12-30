"use client";

import { FadeIn, SectionHead } from "@/components/ui/Reveal";
import { examples, type ExampleTheme } from "@/content/site";
import { cn } from "@/lib/cn";

type Item = (typeof examples.items)[number];

/** Cada exemplo é uma marca fictícia com paleta própria: mostra que o sistema se adapta ao cliente. */
const themes: Record<ExampleTheme, { page: string; ink: string; line: string; accent: string; art: string }> = {
  estetica: {
    page: "bg-[#F3EEE6]", ink: "text-[#2B2622]", line: "bg-[#2B2622]/15", accent: "#A88B6A",
    art: "bg-[radial-gradient(circle_at_35%_40%,#FBF8F2_0%,#E4D8C6_45%,#CDBFA9_100%)]",
  },
  advocacia: {
    page: "bg-[#101826]", ink: "text-[#EDEAE3]", line: "bg-[#EDEAE3]/20", accent: "#C2A57A",
    art: "bg-[linear-gradient(160deg,#1C2A40,#0B1220)]",
  },
  consultoria: {
    page: "bg-[#E8E8E4]", ink: "text-[#111]", line: "bg-[#111]/15", accent: "#111",
    art: "bg-[linear-gradient(rgba(17,17,17,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(17,17,17,0.08)_1px,transparent_1px)] bg-[size:20px_20px] bg-[#DCDCD6]",
  },
};

function Mock({ item }: { item: Item }) {
  const t = themes[item.theme];
  return (
    <div aria-hidden className={cn("relative flex aspect-[4/5] flex-col p-6", t.page, t.ink)}>
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-semibold uppercase tracking-[0.22em]">{item.mock.word}</span>
        <span className="flex gap-2">{[0, 1, 2].map((k) => <i key={k} className={cn("h-px w-5", t.line)} />)}</span>
      </div>
      <p className="mt-8 max-w-[80%] font-serif text-[clamp(1.4rem,2.2vw,1.9rem)] leading-[1.05]">{item.mock.headline}</p>
      <span className="mt-4 inline-flex w-fit rounded-full border px-3 py-1 text-[9px] uppercase tracking-[0.18em]" style={{ borderColor: t.accent }}>
        Agendar
      </span>
      <div className={cn("mt-auto h-[46%] w-full rounded-md", t.art)} />
    </div>
  );
}

export function Examples() {
  return (
    <section id="exemplos" aria-labelledby="exemplos-titulo" className="border-t border-line py-24 md:py-36">
      <div className="wrap">
        <SectionHead id="exemplos-titulo" label={examples.label} title={examples.title} em={examples.em} />

        <div className="grid gap-8 md:grid-cols-3">
          {examples.items.map((item, i) => (
            <FadeIn key={item.theme} delay={i * 0.08}>
              <article className="group">
                <div className="relative overflow-hidden rounded-2xl border border-line transition-transform duration-500 ease-out-expo group-hover:-translate-y-1">
                  <Mock item={item} />
                  <span className="absolute right-4 top-4 rounded-full bg-bg/80 px-2.5 py-1 text-[11px] text-ink backdrop-blur">
                    Ilustrativo
                  </span>
                </div>
                <h3 className="mt-5 text-[18px] font-medium tracking-[-0.02em] text-ink">{item.title}</h3>
                <p className="mt-1.5 text-[15px] leading-[1.6] text-muted">{item.text}</p>
              </article>
            </FadeIn>
          ))}
        </div>

        <p className="mt-12 text-[13px] text-muted">{examples.note}</p>
      </div>
    </section>
  );
}
