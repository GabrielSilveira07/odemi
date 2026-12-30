"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";

const ease = [0.16, 1, 0.3, 1] as const;

/** Entrada única e discreta ao aparecer na tela. */
export function FadeIn({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li";
}) {
  const reduce = useReducedMotion();
  const Tag = as === "li" ? motion.li : motion.div;
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, ease, delay }}
    >
      {children}
    </Tag>
  );
}

/** Cabeçalho de seção: rótulo + título com trecho final em itálico. */
export function SectionHead({
  label,
  title,
  em,
  id,
  light = false,
  className,
}: {
  label: string;
  title: string;
  em: string;
  id: string;
  light?: boolean;
  className?: string;
}) {
  return (
    <FadeIn className={cn("mb-14 flex flex-col gap-5 md:mb-20", className)}>
      <p className={cn("label", light ? "text-paper-muted" : "text-muted")}>{label}</p>
      <h2 id={id} className={cn("heading max-w-[16em] text-h2", light ? "text-bg" : "text-ink")}>
        {title} <em>{em}</em>
      </h2>
    </FadeIn>
  );
}
