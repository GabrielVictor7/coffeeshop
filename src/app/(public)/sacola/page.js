import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getClienteSession } from "@/lib/session";
import { formatPrice } from "@/lib/format";
import {
  atualizarQuantidadeItemSacola,
  removerItemSacola,
  finalizarSacola,
} from "@/actions/sacola";
import { ActionSubmitButton } from "@/components/ui/action-submit-button";

const mensagens = {
  adicionado: "Produto adicionado à sacola.",
  atualizado: "Quantidade atualizada.",
  removido: "Item removido da sacola.",
};

const erros = {
  vazia: "Sua sacola está vazia.",
  quantidade: "Quantidade inválida.",
  acao: "Não foi possível atualizar a sacola.",
  indisponivel: "Remova os produtos indisponíveis antes de finalizar.",
  finalizacao: "Não foi possível finalizar a compra.",
};

export default async function SacolaPage({ searchParams }) {
  const cliente = getClienteSession();

  if (!cliente) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold text-coffee-900">Sua sacola</h1>
        <p className="text-coffee-700">Identifique-se para acessar sua sacola.</p>
        <Link href="/login" className="inline-flex rounded-md bg-coffee-700 px-4 py-2 text-sm font-medium text-white hover:bg-coffee-800">
          Entrar
        </Link>
      </div>
    );
  }

  const sacola = await prisma.sacola.findFirst({
    where: { clienteId: cliente.id, status: "ABERTA" },
    include: {
      itens: {
        include: { produto: true },
        orderBy: { criadoEm: "asc" },
      },
    },
    orderBy: { criadoEm: "desc" },
  });

  const itens = sacola?.itens ?? [];
  const total = itens.reduce((acc, item) => acc + Number(item.produto.preco) * item.quantidade, 0);
  const ok = searchParams?.ok;
  const erro = searchParams?.erro;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-coffee-900">Sua sacola</h1>
        <p className="text-coffee-700">Confira os itens antes de finalizar.</p>
      </div>

      {ok && mensagens[ok] && (
        <p className="rounded-md border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-800">{mensagens[ok]}</p>
      )}
      {erro && (
        <p className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-800">{erros[erro] || "Ocorreu um erro."}</p>
      )}

      {itens.length === 0 ? (
        <div className="rounded-lg border border-dashed border-coffee-300 bg-white p-6 text-coffee-700">
          Sua sacola está vazia. <Link href="/" className="underline">Ver cardápio</Link>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="overflow-x-auto rounded-lg border border-coffee-200 bg-white">
            <table className="min-w-full text-left text-sm">
              <thead className="border-b border-coffee-200 bg-coffee-50 text-coffee-800">
                <tr>
                  <th className="px-4 py-3 font-medium">Produto</th>
                  <th className="px-4 py-3 font-medium">Preço</th>
                  <th className="px-4 py-3 font-medium">Quantidade</th>
                  <th className="px-4 py-3 font-medium">Subtotal</th>
                  <th className="px-4 py-3 font-medium">Ações</th>
                </tr>
              </thead>
              <tbody>
                {itens.map((item) => {
                  const preco = Number(item.produto.preco);
                  const subtotal = preco * item.quantidade;
                  return (
                    <tr key={item.id} className="border-b border-coffee-100 last:border-0">
                      <td className="px-4 py-3">
                        <div className="font-medium text-coffee-900">{item.produto.nome}</div>
                        {!item.produto.ativo && <div className="text-xs text-amber-700">Produto indisponível</div>}
                      </td>
                      <td className="px-4 py-3 text-coffee-700">{formatPrice(preco)}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <form action={atualizarQuantidadeItemSacola}>
                            <input type="hidden" name="itemId" value={item.id} />
                            <input type="hidden" name="quantidade" value={Math.max(1, item.quantidade - 1)} />
                            <ActionSubmitButton pendingText="..." className="rounded border border-coffee-300 px-2 py-1 text-coffee-800 hover:bg-coffee-50 disabled:opacity-60" aria-label="Diminuir quantidade">-</ActionSubmitButton>
                          </form>
                          <span className="min-w-6 text-center text-coffee-900">{item.quantidade}</span>
                          <form action={atualizarQuantidadeItemSacola}>
                            <input type="hidden" name="itemId" value={item.id} />
                            <input type="hidden" name="quantidade" value={item.quantidade + 1} />
                            <ActionSubmitButton pendingText="..." className="rounded border border-coffee-300 px-2 py-1 text-coffee-800 hover:bg-coffee-50 disabled:opacity-60" aria-label="Aumentar quantidade">+</ActionSubmitButton>
                          </form>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-coffee-700">{formatPrice(subtotal)}</td>
                      <td className="px-4 py-3">
                        <form action={removerItemSacola}>
                          <input type="hidden" name="itemId" value={item.id} />
                          <ActionSubmitButton pendingText="Removendo..." className="text-red-700 underline-offset-2 hover:underline disabled:opacity-60">Remover</ActionSubmitButton>
                        </form>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col items-end gap-4 rounded-lg border border-coffee-200 bg-white p-5">
            <div className="text-right">
              <p className="text-sm text-coffee-600">Total</p>
              <p className="text-2xl font-semibold text-coffee-900">{formatPrice(total)}</p>
            </div>
            <div className="flex gap-3">
              <Link href="/" className="rounded-md border border-coffee-300 px-4 py-2 text-sm text-coffee-800 hover:bg-coffee-50">
                Continuar comprando
              </Link>
              <form action={finalizarSacola}>
                <ActionSubmitButton pendingText="Finalizando..." className="rounded-md bg-coffee-700 px-4 py-2 text-sm font-medium text-white hover:bg-coffee-800 disabled:cursor-not-allowed disabled:opacity-60">
                  Finalizar compra
                </ActionSubmitButton>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
