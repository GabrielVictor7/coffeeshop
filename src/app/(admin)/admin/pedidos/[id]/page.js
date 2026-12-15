import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/format";

const statusLabel = {
  RECEBIDO: "Recebido",
  EM_PREPARO: "Em preparo",
  PRONTO: "Pronto",
  ENTREGUE: "Entregue",
  CANCELADO: "Cancelado",
};

export default async function AdminPedidoDetalhePage({ params }) {
  const pedido = await prisma.pedido.findUnique({
    where: { id: params.id },
    include: {
      cliente: true,
      itens: { include: { produto: { select: { nome: true } } } },
    },
  });
  if (!pedido) notFound();

  return (
    <div className="space-y-6">
      <div>
        <Link href="/admin/pedidos" className="text-sm text-coffee-600 hover:text-coffee-900">← Voltar</Link>
        <h1 className="mt-2 text-2xl font-semibold text-coffee-900">Pedido #{pedido.id.slice(-6).toUpperCase()}</h1>
        <p className="text-coffee-700">Detalhes do pedido.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-lg border border-coffee-200 bg-white p-5">
          <h2 className="font-medium text-coffee-900">Cliente</h2>
          <p className="mt-2 text-coffee-800">{pedido.cliente?.nome || "—"}</p>
          <p className="text-sm text-coffee-600">{pedido.cliente?.telefone || ""}</p>
        </div>
        <div className="rounded-lg border border-coffee-200 bg-white p-5">
          <h2 className="font-medium text-coffee-900">Status</h2>
          <p className="mt-2 text-coffee-800">{statusLabel[pedido.status] || pedido.status}</p>
          <p className="text-sm text-coffee-600">{new Date(pedido.criadoEm).toLocaleString("pt-BR")}</p>
        </div>
        <div className="rounded-lg border border-coffee-200 bg-white p-5">
          <h2 className="font-medium text-coffee-900">Total</h2>
          <p className="mt-2 text-2xl font-semibold text-coffee-800">{formatPrice(Number(pedido.total))}</p>
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border border-coffee-200 bg-white">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-coffee-200 bg-coffee-50 text-coffee-800">
            <tr>
              <th className="px-4 py-3 font-medium">Produto</th>
              <th className="px-4 py-3 font-medium">Qtd.</th>
              <th className="px-4 py-3 font-medium">Preço unit.</th>
              <th className="px-4 py-3 font-medium">Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {pedido.itens.map((item) => {
              const unit = Number(item.precoUnitario);
              return (
                <tr key={item.id} className="border-b border-coffee-100 last:border-0">
                  <td className="px-4 py-3 text-coffee-900">{item.produto?.nome || "Produto removido"}</td>
                  <td className="px-4 py-3 text-coffee-700">{item.quantidade}</td>
                  <td className="px-4 py-3 text-coffee-700">{formatPrice(unit)}</td>
                  <td className="px-4 py-3 text-coffee-700">{formatPrice(unit * item.quantidade)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
