import { Logo } from "@/components/brand/Logo";
import { nav, site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-10 py-14 md:flex-row md:items-start md:justify-between">
        <div className="flex flex-col gap-4">
          <Logo />
          <p className="max-w-[22em] text-[14px] leading-[1.6] text-muted">Marca, site e automação para negócios de alto padrão.</p>
        </div>
        <nav aria-label="Rodapé" className="flex flex-wrap gap-x-8 gap-y-3">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-[14px] text-soft transition-colors hover:text-ink">{n.label}</a>
          ))}
        </nav>
      </div>
      <div className="wrap flex flex-col gap-2 border-t border-line py-6 text-[13px] text-muted sm:flex-row sm:justify-between">
        <p>{site.legal.company}</p>
        <p>{site.legal.privacy}</p>
        <p>© {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
