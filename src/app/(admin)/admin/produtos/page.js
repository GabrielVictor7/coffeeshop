import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/format";
import { excluirOuDesativarProduto, alternarAtivoProduto } from "@/actions/produtos";
import { ActionSubmitButton } from "@/components/ui/action-submit-button";

const mensagens = {
  criado: "Produto criado com sucesso.",
  atualizado: "Produto atualizado com sucesso.",
  removido: "Produto removido/desativado com sucesso.",
  status: "Status do produto atualizado.",
};

export default async function AdminProdutosPage({ searchParams }) {
  const produtos = await prisma.produto.findMany({ orderBy: { criadoEm: "desc" } });
  const ok = searchParams?.ok;
  const erro = searchParams?.erro;

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-coffee-900">Produtos</h1>
          <p className="text-coffee-700">Cadastre e gerencie os produtos do cardápio.</p>
        </div>
        <Link
          href="/admin/produtos/novo"
          className="rounded-md bg-coffee-700 px-4 py-2 text-sm font-medium text-white hover:bg-coffee-800"
        >
          Novo produto
        </Link>
      </div>

      {ok && mensagens[ok] && (
        <p className="rounded-md border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-800">{mensagens[ok]}</p>
      )}
      {erro && (
        <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">Não foi possível concluir a ação.</p>
      )}

      <div className="overflow-x-auto rounded-lg border border-coffee-200 bg-white">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-coffee-200 bg-coffee-50 text-coffee-800">
            <tr>
              <th className="px-4 py-3 font-medium">Nome</th>
              <th className="px-4 py-3 font-medium">Categoria</th>
              <th className="px-4 py-3 font-medium">Preço</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Ações</th>
            </tr>
          </thead>
          <tbody>
            {produtos.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-coffee-600">Nenhum produto cadastrado.</td>
              </tr>
            )}
            {produtos.map((p) => (
              <tr key={p.id} className="border-b border-coffee-100 last:border-0">
                <td className="px-4 py-3">
                  <div className="font-medium text-coffee-900">{p.nome}</div>
                  {p.descricao && <div className="max-w-md truncate text-xs text-coffee-600">{p.descricao}</div>}
                </td>
                <td className="px-4 py-3 text-coffee-700">{p.categoria}</td>
                <td className="px-4 py-3 text-coffee-700">{formatPrice(Number(p.preco))}</td>
                <td className="px-4 py-3">
                  <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${p.ativo ? "bg-green-100 text-green-800" : "bg-coffee-100 text-coffee-700"}`}>
                    {p.ativo ? "Ativo" : "Inativo"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link href={`/admin/produtos/${p.id}`} className="text-coffee-700 underline-offset-2 hover:underline">Ver</Link>
                    <Link href={`/admin/produtos/${p.id}/editar`} className="text-coffee-700 underline-offset-2 hover:underline">Editar</Link>
                    <form action={alternarAtivoProduto}>
                      <input type="hidden" name="id" value={p.id} />
                      <ActionSubmitButton pendingText="..." className="text-coffee-700 underline-offset-2 hover:underline disabled:opacity-60">
                        {p.ativo ? "Desativar" : "Ativar"}
                      </ActionSubmitButton>
                    </form>
                    <form action={excluirOuDesativarProduto}>
                      <input type="hidden" name="id" value={p.id} />
                      <ActionSubmitButton pendingText="..." className="text-red-700 underline-offset-2 hover:underline disabled:opacity-60">
                        Excluir
                      </ActionSubmitButton>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-coffee-600">Produtos com histórico em pedidos/sacolas são desativados em vez de excluídos.</p>
    </div>
  );
}
