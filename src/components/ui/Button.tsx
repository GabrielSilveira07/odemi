import { cn } from "@/lib/cn";

type Props = {
  children: React.ReactNode;
  href?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  variant?: "primary" | "ghost";
  className?: string;
};

/** Botão em pílula: primário esmeralda ou contorno discreto. */
export function Button({ children, href, type = "button", disabled, variant = "primary", className }: Props) {
  const classes = cn(
    "group inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full px-7 text-[15px] font-medium",
    "transition-[transform,background-color,border-color] duration-300 ease-out-expo hover:-translate-y-0.5 active:translate-y-0",
    "disabled:pointer-events-none disabled:opacity-50",
    variant === "primary"
      ? "bg-accent text-bg hover:bg-[#1FE6A2]"
      : "border border-line text-ink hover:border-muted",
    className,
  );
  const inner = (
    <>
      {children}
      {variant === "primary" && (
        <span aria-hidden className="transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5">→</span>
      )}
    </>
  );
  return href ? (
    <a href={href} className={classes}>{inner}</a>
  ) : (
    <button type={type} disabled={disabled} className={classes}>{inner}</button>
  );
}
