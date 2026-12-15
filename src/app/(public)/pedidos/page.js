import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getClienteSession } from "@/lib/session";
import { formatPrice } from "@/lib/format";

const statusLabel = {
  RECEBIDO: "Recebido",
  EM_PREPARO: "Em preparo",
  PRONTO: "Pronto",
  ENTREGUE: "Entregue",
  CANCELADO: "Cancelado",
};
const statusClass = {
  RECEBIDO: "bg-sand-100 text-coffee-800",
  EM_PREPARO: "bg-amber-50 text-amber-800",
  PRONTO: "bg-olive-100 text-olive-600",
  ENTREGUE: "bg-green-50 text-green-800",
  CANCELADO: "bg-red-50 text-red-700",
};

export const metadata = { title: "Meus pedidos | Âmbar Café" };

export default async function PedidosPage({ searchParams }) {
  const cliente = getClienteSession();

  if (!cliente) {
    return (
      <div className="bg-cream-100">
        <div className="container-shell py-16">
          <div className="mx-auto max-w-lg rounded-sm border border-cream-300 bg-white p-10 text-center shadow-card">
            <p className="section-kicker">Pedidos</p>
            <h1 className="mt-4 font-serif text-3xl text-coffee-900">Acompanhe seus pedidos</h1>
            <p className="mt-4 text-sm leading-7 text-coffee-700/80">Identifique-se para ver seu histórico de compras.</p>
            <Link href="/login" className="btn-primary mt-8">Entrar</Link>
          </div>
        </div>
      </div>
    );
  }

  const pedidos = await prisma.pedido.findMany({
    where: { clienteId: cliente.id },
    include: { _count: { select: { itens: true } } },
    orderBy: { criadoEm: "desc" },
  });

  const ok = searchParams?.ok;
  const pedidoId = searchParams?.pedido;

  return (
    <div className="bg-cream-100">
      <div className="container-shell py-12 lg:py-16">
        <p className="section-kicker">Minha conta</p>
        <h1 className="mt-4 font-serif text-4xl tracking-tight text-coffee-900">Seus pedidos</h1>
        <p className="mt-3 text-coffee-700/80">Acompanhe o histórico e o status das suas compras.</p>

        {ok === "criado" && (
          <p className="mt-6 rounded-sm border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
            Pedido realizado com sucesso{pedidoId ? ` (#${pedidoId.slice(-6).toUpperCase()})` : ""}.
          </p>
        )}

        {pedidos.length === 0 ? (
          <div className="mt-10 rounded-sm border border-dashed border-cream-300 bg-white p-12 text-center">
            <p className="font-serif text-2xl text-coffee-900">Você ainda não fez pedidos</p>
            <p className="mt-3 text-sm leading-7 text-coffee-700/80">Quando finalizar sua primeira compra, ela aparecerá aqui.</p>
            <Link href="/produtos" className="btn-primary mt-8">Explorar cardápio</Link>
          </div>
        ) : (
          <div className="mt-10 overflow-x-auto rounded-sm border border-cream-300 bg-white shadow-card">
            <table className="min-w-full text-left text-sm">
              <thead className="border-b border-cream-300 bg-cream-50 text-coffee-800">
                <tr>
                  <th className="px-5 py-4 font-medium">Pedido</th>
                  <th className="px-5 py-4 font-medium">Data</th>
                  <th className="px-5 py-4 font-medium">Itens</th>
                  <th className="px-5 py-4 font-medium">Total</th>
                  <th className="px-5 py-4 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {pedidos.map((pedido) => (
                  <tr key={pedido.id} className="border-b border-cream-200 last:border-0">
                    <td className="px-5 py-4 font-medium text-coffee-900">
                      <Link href={`/pedidos/${pedido.id}`} className="underline decoration-cream-300 underline-offset-4 hover:text-coffee-700">
                        #{pedido.id.slice(-6).toUpperCase()}
                      </Link>
                    </td>
                    <td className="px-5 py-4 text-coffee-700">{new Date(pedido.criadoEm).toLocaleString("pt-BR")}</td>
                    <td className="px-5 py-4 text-coffee-700">{pedido._count.itens}</td>
                    <td className="px-5 py-4 text-coffee-700">{formatPrice(Number(pedido.total))}</td>
                    <td className="px-5 py-4">
                      <span className={`inline-flex rounded-sm px-2.5 py-1 text-xs font-medium ${statusClass[pedido.status] || "bg-cream-100 text-coffee-700"}`}>
                        {statusLabel[pedido.status] || pedido.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
