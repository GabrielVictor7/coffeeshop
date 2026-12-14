import Link from "next/link";

const cards = [
  { href: "/admin/produtos", title: "Produtos", desc: "Cadastre e gerencie o cardápio." },
  { href: "/admin/clientes", title: "Clientes", desc: "Gerencie clientes cadastrados." },
  { href: "/admin/pedidos", title: "Pedidos", desc: "Acompanhe e atualize pedidos." },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-coffee-900">Painel</h1>
        <p className="text-coffee-700">Gerencie o catálogo, clientes e pedidos.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {cards.map((c) => (
          <Link key={c.href} href={c.href} className="rounded-lg border border-coffee-200 bg-white p-5 hover:border-coffee-400">
            <h2 className="font-medium text-coffee-900">{c.title}</h2>
            <p className="mt-1 text-sm text-coffee-700">{c.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
