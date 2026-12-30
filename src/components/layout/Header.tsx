"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { hero, nav } from "@/content/site";
import { cn } from "@/lib/cn";

/** Header fixo: transparente no topo, fundo translúcido após rolar. Menu em tela cheia no mobile. */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
          scrolled || open ? "border-line bg-bg/80 backdrop-blur-xl" : "border-transparent",
        )}
      >
        <div className="wrap flex h-[68px] items-center justify-between">
          <Logo />

          <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="text-[14px] text-muted transition-colors hover:text-ink">
                {item.label}
              </a>
            ))}
            <a
              href={hero.cta.href}
              className="rounded-full border border-line px-4 py-2 text-[14px] text-ink transition-colors hover:border-accent hover:text-accent"
            >
              {hero.cta.label}
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="flex size-11 items-center justify-center md:hidden"
          >
            <span className="relative block h-[8px] w-5" aria-hidden>
              <span className={cn("absolute left-0 h-px w-full bg-ink transition-all duration-300", open ? "top-[4px] rotate-45" : "top-0")} />
              <span className={cn("absolute left-0 h-px w-full bg-ink transition-all duration-300", open ? "top-[4px] -rotate-45" : "top-[8px]")} />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            className="fixed inset-0 z-40 flex flex-col bg-bg pt-[68px] md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <nav aria-label="Menu" className="wrap mt-8 flex flex-col">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-line py-5 text-[28px] font-medium tracking-[-0.03em] text-ink"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="wrap mt-auto pb-10">
              <a
                href={hero.cta.href}
                onClick={() => setOpen(false)}
                className="flex min-h-13 items-center justify-center rounded-full bg-accent text-[15px] font-medium text-bg"
              >
                {hero.cta.label} →
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
