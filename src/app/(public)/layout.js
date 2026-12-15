import Link from "next/link";
import { getClienteSession } from "@/lib/session";

export const dynamic = "force-dynamic";

export default function PublicLayout({ children }) {
  const cliente = getClienteSession();

  return (
    <div className="min-h-screen">
      <header className="border-b border-coffee-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4">
          <Link href="/" className="text-xl font-semibold tracking-tight text-coffee-800">
            Coffeeshop
          </Link>
          <nav className="flex items-center gap-4 text-sm text-coffee-700">
            <Link href="/" className="hover:text-coffee-900">Cardápio</Link>
            <Link href="/sacola" className="hover:text-coffee-900">Sacola</Link>
            <Link href="/pedidos" className="hover:text-coffee-900">Pedidos</Link>
            {cliente ? (
              <span className="rounded-full bg-coffee-100 px-3 py-1 text-coffee-800">
                {cliente.nome || "Cliente"}
              </span>
            ) : (
              <Link href="/login" className="rounded-md bg-coffee-700 px-3 py-1.5 text-white hover:bg-coffee-800">
                Entrar
              </Link>
            )}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
    </div>
  );
}
