import Link from "next/link";
import { notFound, redirect } from "next/navigation";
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

export default async function PedidoDetalhePage({ params }) {
  const cliente = getClienteSession();
  if (!cliente) redirect("/login");

  const pedido = await prisma.pedido.findUnique({
    where: { id: params.id },
    include: { itens: { include: { produto: { select: { nome: true } } } } },
  });
  if (!pedido || pedido.clienteId !== cliente.id) notFound();

  return (
    <div className="space-y-6">
      <div>
        <Link href="/pedidos" className="text-sm text-coffee-600 hover:text-coffee-900">← Voltar</Link>
        <h1 className="mt-2 text-2xl font-semibold text-coffee-900">Pedido #{pedido.id.slice(-6).toUpperCase()}</h1>
        <p className="text-coffee-700">
          {new Date(pedido.criadoEm).toLocaleString("pt-BR")} · {statusLabel[pedido.status] || pedido.status}
        </p>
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

      <div className="rounded-lg border border-coffee-200 bg-white p-5 text-right">
        <p className="text-sm text-coffee-600">Total</p>
        <p className="text-2xl font-semibold text-coffee-900">{formatPrice(Number(pedido.total))}</p>
      </div>
    </div>
  );
}
