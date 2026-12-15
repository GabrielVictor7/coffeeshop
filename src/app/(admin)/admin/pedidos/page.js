import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/format";
import { atualizarStatusPedido, cancelarPedido } from "@/actions/pedidos";
import { ActionSubmitButton } from "@/components/ui/action-submit-button";

const statusLabel = {
  RECEBIDO: "Recebido",
  EM_PREPARO: "Em preparo",
  PRONTO: "Pronto",
  ENTREGUE: "Entregue",
  CANCELADO: "Cancelado",
};

const mensagens = {
  status: "Status do pedido atualizado.",
  cancelado: "Pedido cancelado.",
};
const erros = { acao: "Não foi possível concluir a ação." };

export default async function AdminPedidosPage({ searchParams }) {
  const pedidos = await prisma.pedido.findMany({
    include: {
      cliente: { select: { nome: true, telefone: true } },
      _count: { select: { itens: true } },
    },
    orderBy: { criadoEm: "desc" },
  });
  const ok = searchParams?.ok;
  const erro = searchParams?.erro;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-coffee-900">Pedidos</h1>
        <p className="text-coffee-700">Acompanhe e gerencie os pedidos.</p>
      </div>

      {ok && mensagens[ok] && <p className="rounded-md border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-800">{mensagens[ok]}</p>}
      {erro && <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{erros[erro] || erros.acao}</p>}

      <div className="overflow-x-auto rounded-lg border border-coffee-200 bg-white">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-coffee-200 bg-coffee-50 text-coffee-800">
            <tr>
              <th className="px-4 py-3 font-medium">Pedido</th>
              <th className="px-4 py-3 font-medium">Cliente</th>
              <th className="px-4 py-3 font-medium">Data</th>
              <th className="px-4 py-3 font-medium">Total</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Ações</th>
            </tr>
          </thead>
          <tbody>
            {pedidos.length === 0 && (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-coffee-600">Nenhum pedido registrado.</td></tr>
            )}
            {pedidos.map((p) => (
              <tr key={p.id} className="border-b border-coffee-100 last:border-0 align-top">
                <td className="px-4 py-3">
                  <div className="font-medium text-coffee-900">#{p.id.slice(-6).toUpperCase()}</div>
                  <div className="text-xs text-coffee-600">{p._count.itens} item(ns)</div>
                </td>
                <td className="px-4 py-3 text-coffee-700">
                  <div>{p.cliente?.nome || "—"}</div>
                  <div className="text-xs text-coffee-600">{p.cliente?.telefone || ""}</div>
                </td>
                <td className="px-4 py-3 text-coffee-700">{new Date(p.criadoEm).toLocaleString("pt-BR")}</td>
                <td className="px-4 py-3 text-coffee-700">{formatPrice(Number(p.total))}</td>
                <td className="px-4 py-3">
                  <form action={atualizarStatusPedido} className="flex items-center gap-2">
                    <input type="hidden" name="id" value={p.id} />
                    <select name="status" defaultValue={p.status} className="rounded border border-coffee-300 bg-white px-2 py-1 text-xs text-coffee-800">
                      {Object.entries(statusLabel).map(([value, label]) => (
                        <option key={value} value={value}>{label}</option>
                      ))}
                    </select>
                    <ActionSubmitButton pendingText="..." className="text-xs text-coffee-700 underline-offset-2 hover:underline disabled:opacity-60">Salvar</ActionSubmitButton>
                  </form>
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link href={`/admin/pedidos/${p.id}`} className="text-coffee-700 underline-offset-2 hover:underline">Ver</Link>
                    {p.status !== "CANCELADO" && (
                      <form action={cancelarPedido}>
                        <input type="hidden" name="id" value={p.id} />
                        <ActionSubmitButton pendingText="..." className="text-red-700 underline-offset-2 hover:underline disabled:opacity-60">Cancelar</ActionSubmitButton>
                      </form>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
