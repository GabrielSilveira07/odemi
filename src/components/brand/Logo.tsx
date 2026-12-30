import { cn } from "@/lib/cn";

/** Monograma: círculo atravessado por uma linha horizontal. */
export function Monogram({ className, strokeWidth = 1.75 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="17" strokeWidth={strokeWidth} vectorEffect="non-scaling-stroke" />
      <line x1="2" y1="24" x2="46" y2="24" strokeWidth={strokeWidth} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <a href="#topo" aria-label="Odemi, voltar ao início" className={cn("group inline-flex items-center gap-2.5 text-ink", className)}>
      <Monogram className="size-6 text-accent transition-transform duration-700 ease-out-expo group-hover:rotate-180" />
      <span className="text-[15px] font-semibold uppercase tracking-[0.18em]">Odemi</span>
    </a>
  );
}
