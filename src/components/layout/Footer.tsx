import { Logo } from "@/components/brand/Logo";
import { nav, site } from "@/content/site";

/** Rodapé: assinatura, navegação e linhas legais. */
export function Footer() {
  return (
    <footer data-theme="dark" className="grain relative bg-tinta pt-24 text-pedra">
      <div className="wrap relative z-10">
        <div className="grid grid-cols-12 gap-x-6 gap-y-12 border-b border-marfim/10 pb-16">
          <div className="col-span-12 md:col-span-6">
            <Logo tone="light" />
            <p className="serif-title mt-10 text-[clamp(2rem,3.4vw,3rem)] italic leading-tight text-marfim">{site.claim}</p>
            <a href="#contato" className="group mt-8 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-latao-claro">
              Solicitar uma conversa
              <span className="h-px w-8 bg-latao transition-all duration-500 ease-out-expo group-hover:w-14" />
            </a>
          </div>
          <nav aria-label="Rodapé" className="col-span-6 md:col-span-3 md:col-start-10">
            <p className="mb-5 text-[11px] uppercase tracking-[0.22em] text-pedra/60">Navegação</p>
            <ul className="flex flex-col gap-3">
              {nav.map((n) => (
                <li key={n.href}><a href={n.href} className="text-[15px] text-marfim/80 transition-colors hover:text-marfim">{n.label}</a></li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-2 py-8 text-[13px] sm:flex-row sm:justify-between">
          <p>{site.legal.company}</p>
          <p>{site.legal.privacy}</p>
          <p>© {new Date().getFullYear()}</p>
        </div>
      </div>
    </footer>
  );
}
