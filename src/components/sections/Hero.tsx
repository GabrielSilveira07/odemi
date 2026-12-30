"use client";

import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { hero, services } from "@/content/site";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  const enter = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, ease, delay },
  });

  return (
    <section id="topo" aria-labelledby="hero-titulo" className="relative overflow-hidden pt-[68px]">
      {/* luz esmeralda + monograma, decorativos */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[15%] -top-[20%] aspect-square w-[min(80vw,900px)] rounded-full bg-[radial-gradient(circle,rgba(0,214,143,0.22),transparent_62%)]"
      />
      <motion.svg
        aria-hidden
        viewBox="0 0 100 100"
        fill="none"
        className="pointer-events-none absolute right-[-8%] top-[12%] w-[min(52vw,620px)] opacity-30 md:opacity-100"
        initial={reduce ? false : { opacity: 0, rotate: -20 }}
        animate={{ opacity: 1, rotate: 0 }}
        transition={{ duration: 1.8, ease }}
      >
        <circle cx="50" cy="50" r="36" stroke="#00D68F" strokeWidth="0.3" />
        <circle cx="50" cy="50" r="46" stroke="#F5F5F0" strokeOpacity="0.07" strokeWidth="0.2" />
        <line x1="0" y1="50" x2="100" y2="50" stroke="#F5F5F0" strokeOpacity="0.3" strokeWidth="0.2" />
      </motion.svg>

      <div className="wrap relative pb-20 pt-20 md:pb-28 md:pt-32">
        <motion.h1 id="hero-titulo" {...enter(0.05)} className="heading max-w-[12em] text-display text-ink [&_em]:text-accent">
          {hero.title} <em>{hero.em}</em>
        </motion.h1>

        <motion.p {...enter(0.2)} className="mt-8 max-w-[34em] text-[17px] leading-[1.7] text-soft md:text-[18px]">
          {hero.lead}
        </motion.p>

        <motion.div {...enter(0.3)} className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button href={hero.cta.href}>{hero.cta.label}</Button>
          <Button href={hero.secondary.href} variant="ghost">{hero.secondary.label}</Button>
        </motion.div>

        <motion.ul
          {...enter(0.45)}
          className="mt-20 grid grid-cols-2 border-t border-line md:mt-28 md:grid-cols-4"
          aria-label="Serviços"
        >
          {services.items.map((s, i) => (
            <li key={s.title} className="border-b border-line py-5 pr-4 md:border-b-0 md:border-r md:pl-5 md:first:pl-0 md:last:border-r-0">
              <a href="#servicos" className="group flex flex-col gap-1">
                <span className="text-[12px] text-muted">0{i + 1}</span>
                <span className="text-[15px] text-ink transition-colors group-hover:text-accent">{s.title}</span>
              </a>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
