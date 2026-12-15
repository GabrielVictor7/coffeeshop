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

export default async function PedidosPage({ searchParams }) {
  const cliente = getClienteSession();

  if (!cliente) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold text-coffee-900">Seus pedidos</h1>
        <p className="text-coffee-700">Identifique-se para ver seus pedidos.</p>
        <Link href="/login" className="inline-flex rounded-md bg-coffee-700 px-4 py-2 text-sm font-medium text-white hover:bg-coffee-800">
          Entrar
        </Link>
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
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-coffee-900">Seus pedidos</h1>
        <p className="text-coffee-700">Acompanhe o histórico das suas compras.</p>
      </div>

      {ok === "criado" && (
        <p className="rounded-md border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-800">
          Pedido realizado com sucesso{pedidoId ? ` (#${pedidoId.slice(-6).toUpperCase()})` : ""}.
        </p>
      )}

      {pedidos.length === 0 ? (
        <div className="rounded-lg border border-dashed border-coffee-300 bg-white p-6 text-coffee-700">
          Você ainda não fez pedidos.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-coffee-200 bg-white">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-coffee-200 bg-coffee-50 text-coffee-800">
              <tr>
                <th className="px-4 py-3 font-medium">Pedido</th>
                <th className="px-4 py-3 font-medium">Data</th>
                <th className="px-4 py-3 font-medium">Itens</th>
                <th className="px-4 py-3 font-medium">Total</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {pedidos.map((pedido) => (
                <tr key={pedido.id} className="border-b border-coffee-100 last:border-0">
                  <td className="px-4 py-3 font-medium text-coffee-900">
                    <Link href={`/pedidos/${pedido.id}`} className="underline-offset-2 hover:underline">
                      #{pedido.id.slice(-6).toUpperCase()}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-coffee-700">{new Date(pedido.criadoEm).toLocaleString("pt-BR")}</td>
                  <td className="px-4 py-3 text-coffee-700">{pedido._count.itens}</td>
                  <td className="px-4 py-3 text-coffee-700">{formatPrice(Number(pedido.total))}</td>
                  <td className="px-4 py-3 text-coffee-700">{statusLabel[pedido.status] || pedido.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
