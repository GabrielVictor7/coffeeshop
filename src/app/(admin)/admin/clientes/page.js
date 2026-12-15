import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { excluirCliente } from "@/actions/clientes";
import { ActionSubmitButton } from "@/components/ui/action-submit-button";

const mensagens = {
  criado: "Cliente criado com sucesso.",
  atualizado: "Cliente atualizado com sucesso.",
  removido: "Cliente removido com sucesso.",
};

const erros = {
  vinculo: "Cliente possui pedidos e não pode ser excluído.",
  acao: "Não foi possível concluir a ação.",
};

export default async function AdminClientesPage({ searchParams }) {
  const clientes = await prisma.cliente.findMany({
    orderBy: { criadoEm: "desc" },
    include: { _count: { select: { pedidos: true } } },
  });
  const ok = searchParams?.ok;
  const erro = searchParams?.erro;

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-coffee-900">Clientes</h1>
          <p className="text-coffee-700">Cadastre e gerencie os clientes.</p>
        </div>
        <Link href="/admin/clientes/novo" className="rounded-md bg-coffee-700 px-4 py-2 text-sm font-medium text-white hover:bg-coffee-800">
          Novo cliente
        </Link>
      </div>

      {ok && mensagens[ok] && <p className="rounded-md border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-800">{mensagens[ok]}</p>}
      {erro && <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{erros[erro] || erros.acao}</p>}

      <div className="overflow-x-auto rounded-lg border border-coffee-200 bg-white">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-coffee-200 bg-coffee-50 text-coffee-800">
            <tr>
              <th className="px-4 py-3 font-medium">Nome</th>
              <th className="px-4 py-3 font-medium">Telefone</th>
              <th className="px-4 py-3 font-medium">Pedidos</th>
              <th className="px-4 py-3 font-medium">Ações</th>
            </tr>
          </thead>
          <tbody>
            {clientes.length === 0 && (
              <tr><td colSpan={4} className="px-4 py-8 text-center text-coffee-600">Nenhum cliente cadastrado.</td></tr>
            )}
            {clientes.map((c) => (
              <tr key={c.id} className="border-b border-coffee-100 last:border-0">
                <td className="px-4 py-3 font-medium text-coffee-900">{c.nome}</td>
                <td className="px-4 py-3 text-coffee-700">{c.telefone}</td>
                <td className="px-4 py-3 text-coffee-700">{c._count.pedidos}</td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link href={`/admin/clientes/${c.id}`} className="text-coffee-700 underline-offset-2 hover:underline">Ver</Link>
                    <Link href={`/admin/clientes/${c.id}/editar`} className="text-coffee-700 underline-offset-2 hover:underline">Editar</Link>
                    <form action={excluirCliente}>
                      <input type="hidden" name="id" value={c.id} />
                      <ActionSubmitButton pendingText="..." className="text-red-700 underline-offset-2 hover:underline disabled:opacity-60">Excluir</ActionSubmitButton>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-coffee-600">Clientes com pedidos vinculados não podem ser excluídos.</p>
    </div>
  );
}
