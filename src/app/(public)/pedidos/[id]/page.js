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
const statusClass = {
  RECEBIDO: "bg-sand-100 text-coffee-800",
  EM_PREPARO: "bg-amber-50 text-amber-800",
  PRONTO: "bg-olive-100 text-olive-600",
  ENTREGUE: "bg-green-50 text-green-800",
  CANCELADO: "bg-red-50 text-red-700",
};

export const metadata = { title: "Detalhe do pedido | Âmbar Café" };

export default async function PedidoDetalhePage({ params }) {
  const cliente = getClienteSession();
  if (!cliente) redirect("/login");

  const pedido = await prisma.pedido.findUnique({
    where: { id: params.id },
    include: { itens: { include: { produto: { select: { nome: true } } } } },
  });
  if (!pedido || pedido.clienteId !== cliente.id) notFound();

  return (
    <div className="bg-cream-100">
      <div className="container-shell py-12 lg:py-16">
        <Link href="/pedidos" className="inline-flex items-center gap-2 text-sm text-coffee-700 transition hover:text-coffee-900">
          <span aria-hidden="true">←</span> Voltar para pedidos
        </Link>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-kicker">Pedido</p>
            <h1 className="mt-3 font-serif text-4xl tracking-tight text-coffee-900">#{pedido.id.slice(-6).toUpperCase()}</h1>
            <p className="mt-3 text-sm text-coffee-700/80">{new Date(pedido.criadoEm).toLocaleString("pt-BR")}</p>
          </div>
          <span className={`inline-flex w-fit rounded-sm px-3 py-1.5 text-xs font-medium ${statusClass[pedido.status] || "bg-cream-100 text-coffee-700"}`}>
            {statusLabel[pedido.status] || pedido.status}
          </span>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_320px] lg:items-start">
          <div className="overflow-x-auto rounded-sm border border-cream-300 bg-white shadow-card">
            <table className="min-w-full text-left text-sm">
              <thead className="border-b border-cream-300 bg-cream-50 text-coffee-800">
                <tr>
                  <th className="px-5 py-4 font-medium">Produto</th>
                  <th className="px-5 py-4 font-medium">Qtd.</th>
                  <th className="px-5 py-4 font-medium">Preço unit.</th>
                  <th className="px-5 py-4 font-medium">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {pedido.itens.map((item) => {
                  const unit = Number(item.precoUnitario);
                  return (
                    <tr key={item.id} className="border-b border-cream-200 last:border-0">
                      <td className="px-5 py-4 text-coffee-900">{item.produto?.nome || "Produto"}</td>
                      <td className="px-5 py-4 text-coffee-700">{item.quantidade}</td>
                      <td className="px-5 py-4 text-coffee-700">{formatPrice(unit)}</td>
                      <td className="px-5 py-4 text-coffee-700">{formatPrice(unit * item.quantidade)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="rounded-sm border border-cream-300 bg-white p-6 shadow-card">
            <h2 className="font-serif text-2xl text-coffee-900">Resumo</h2>
            <div className="mt-6 space-y-3 border-b border-cream-300 pb-5 text-sm text-coffee-700">
              <div className="flex justify-between"><span>Itens</span><span>{pedido.itens.reduce((a, i) => a + i.quantidade, 0)}</span></div>
              <div className="flex justify-between"><span>Status</span><span>{statusLabel[pedido.status] || pedido.status}</span></div>
            </div>
            <div className="mt-5 flex items-center justify-between">
              <span className="font-medium text-coffee-900">Total</span>
              <span className="font-serif text-2xl text-coffee-800">{formatPrice(Number(pedido.total))}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
