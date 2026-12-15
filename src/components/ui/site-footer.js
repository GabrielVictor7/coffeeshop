import Link from "next/link";
import { IconMail, IconMapPin, IconClock, IconShield, IconCreditCard } from "@/components/ui/icons";

const navLinks = [
  { href: "/", label: "Página inicial" },
  { href: "/produtos", label: "Produtos" },
  { href: "/#sobre", label: "Sobre nós" },
  { href: "/contato", label: "Contato" },
];

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-cream-300 bg-coffee-900 text-cream-100">
      <div className="container-shell py-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          <div className="space-y-5">
            <div>
              <p className="font-serif text-2xl tracking-tight text-cream-50">Âmbar Café</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-sand-300">Cafés especiais</p>
            </div>
            <p className="max-w-xs text-sm leading-7 text-cream-200/85">
              Uma cafeteria artesanal dedicada a cafés especiais, preparados com cuidado para tornar o seu dia mais acolhedor.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-sand-300">Navegação</h3>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-cream-100/80 transition hover:text-sand-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-sand-300">Atendimento</h3>
            <ul className="mt-5 space-y-4 text-sm text-cream-100/80">
              <li className="flex gap-3">
                <IconMail className="mt-0.5 h-4 w-4 shrink-0 text-sand-300" />
                <Link href="/contato" className="transition hover:text-sand-200">Fale conosco</Link>
              </li>
              <li className="flex gap-3">
                <IconMapPin className="mt-0.5 h-4 w-4 shrink-0 text-sand-300" />
                <span>Atendimento e retirada conforme informações da loja.</span>
              </li>
              <li className="flex gap-3">
                <IconClock className="mt-0.5 h-4 w-4 shrink-0 text-sand-300" />
                <span>Horários disponíveis na página de contato.</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-sand-300">Informações</h3>
            <ul className="mt-5 space-y-3">
              <li><Link href="/politica-de-privacidade" className="text-sm text-cream-100/80 transition hover:text-sand-200">Política de privacidade</Link></li>
              <li><Link href="/termos-de-uso" className="text-sm text-cream-100/80 transition hover:text-sand-200">Termos de uso</Link></li>
              <li><Link href="/trocas-e-devolucoes" className="text-sm text-cream-100/80 transition hover:text-sand-200">Trocas e devoluções</Link></li>
              <li><Link href="/entrega-e-frete" className="text-sm text-cream-100/80 transition hover:text-sand-200">Entrega e frete</Link></li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-4 text-cream-100/60">
              <span className="inline-flex items-center gap-2 text-xs"><IconShield className="h-4 w-4" />Compra segura</span>
              <span className="inline-flex items-center gap-2 text-xs"><IconCreditCard className="h-4 w-4" />Pagamento na finalização</span>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-cream-100/10 pt-6 text-xs text-cream-100/55 sm:flex-row sm:items-center">
          <p>© {year} Âmbar Café. Todos os direitos reservados.</p>
          <p className="tracking-wide">Feito com cuidado em cada detalhe.</p>
        </div>
      </div>
    </footer>
  );
}
