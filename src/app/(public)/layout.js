import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getClienteSession } from "@/lib/session";
import { sairCliente } from "@/actions/clientes";
import { MobileNav } from "@/components/ui/mobile-nav";
import { SiteFooter } from "@/components/ui/site-footer";
import { IconShoppingBag, IconSearch, IconUser } from "@/components/ui/icons";

export const dynamic = "force-dynamic";

const navLinks = [
  { href: "/", label: "Início" },
  { href: "/produtos", label: "Cafés" },
  { href: "/#sobre", label: "Sobre nós" },
  { href: "/contato", label: "Contato" },
];

async function getCartCount(clienteId) {
  if (!clienteId) return 0;
  const sacola = await prisma.sacola.findFirst({
    where: { clienteId, status: "ABERTA" },
    include: { itens: { select: { quantidade: true } } },
  });
  if (!sacola) return 0;
  return sacola.itens.reduce((acc, item) => acc + item.quantidade, 0);
}

export default async function PublicLayout({ children }) {
  const cliente = getClienteSession();
  const cartCount = await getCartCount(cliente?.id);

  return (
    <div className="min-h-screen bg-cream-100">
      <div className="border-b border-coffee-900/10 bg-coffee-900 text-cream-100">
        <div className="container-shell flex min-h-10 items-center justify-between gap-4 py-2 text-[11px] tracking-[0.12em]">
          <p className="hidden text-cream-100/80 sm:block">Cafés especiais, preparados com calma e cuidado.</p>
          <p className="text-cream-100/85">Pedidos feitos com carinho • Retirada e acompanhamento pelo site</p>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-cream-300/90 bg-cream-50/92 backdrop-blur-md">
        <div className="container-shell relative flex h-20 items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <MobileNav links={navLinks}>
              <div className="flex flex-col gap-2">
                {cliente ? (
                  <>
                    <Link href="/pedidos" className="px-2 py-2 text-sm text-coffee-800">
                      Olá, {cliente.nome}
                    </Link>
                    <form action={sairCliente}>
                      <button type="submit" className="px-2 py-2 text-left text-sm text-coffee-700 transition hover:text-coffee-900">
                        Sair
                      </button>
                    </form>
                  </>
                ) : (
                  <Link href="/login" className="px-2 py-2 text-sm text-coffee-800">
                    Entrar
                  </Link>
                )}
              </div>
            </MobileNav>
            <Link href="/" className="group flex flex-col leading-none">
              <span className="font-serif text-2xl tracking-tight text-coffee-800 sm:text-[1.7rem]">Âmbar Café</span>
              <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.24em] text-olive-600">Cafeteria artesanal</span>
            </Link>
          </div>

          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-coffee-700 transition hover:text-coffee-900"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <Link
              href="/produtos"
              aria-label="Buscar produtos"
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-coffee-800 transition hover:bg-coffee-100"
            >
              <IconSearch className="h-5 w-5" />
            </Link>
            {cliente ? (
              <div className="hidden items-center sm:flex">
                <Link
                  href="/pedidos"
                  aria-label="Minha conta"
                  className="inline-flex h-10 items-center gap-2 rounded-sm px-3 text-sm text-coffee-800 transition hover:bg-coffee-100"
                >
                  <IconUser className="h-5 w-5" />
                  <span className="max-w-[120px] truncate">{cliente.nome.split(" ")[0]}</span>
                </Link>
                <form action={sairCliente}>
                  <button
                    type="submit"
                    className="inline-flex h-10 items-center rounded-sm px-2 text-sm text-coffee-600 transition hover:bg-coffee-100 hover:text-coffee-900"
                  >
                    Sair
                  </button>
                </form>
              </div>
            ) : (
              <Link
                href="/login"
                aria-label="Entrar"
                className="hidden h-10 items-center gap-2 rounded-sm px-3 text-sm text-coffee-800 transition hover:bg-coffee-100 sm:inline-flex"
              >
                <IconUser className="h-5 w-5" />
                <span>Entrar</span>
              </Link>
            )}
            <Link
              href={cliente ? "/pedidos" : "/login"}
              aria-label={cliente ? "Minha conta" : "Entrar"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-coffee-800 transition hover:bg-coffee-100 sm:hidden"
            >
              <IconUser className="h-5 w-5" />
            </Link>
            <Link
              href="/sacola"
              aria-label="Sacola"
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-sm text-coffee-800 transition hover:bg-coffee-100"
            >
              <IconShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute right-1 top-1 flex min-w-[18px] items-center justify-center rounded-full bg-coffee-700 px-1 text-[10px] font-medium leading-[18px] text-cream-50">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}
