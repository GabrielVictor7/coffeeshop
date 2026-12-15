import Link from "next/link";

export const dynamic = "force-dynamic";

export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-coffee-50">
      <header className="border-b border-coffee-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
          <div className="flex items-center gap-6">
            <Link href="/admin/dashboard" className="text-lg font-semibold text-coffee-900">
              Admin · Coffeeshop
            </Link>
            <nav className="flex items-center gap-4 text-sm text-coffee-700">
              <Link href="/admin/produtos" className="hover:text-coffee-900">Produtos</Link>
              <Link href="/admin/clientes" className="hover:text-coffee-900">Clientes</Link>
              <Link href="/admin/pedidos" className="hover:text-coffee-900">Pedidos</Link>
            </nav>
          </div>
          <Link href="/" className="text-sm text-coffee-600 hover:text-coffee-900">Ver loja</Link>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
    </div>
  );
}
