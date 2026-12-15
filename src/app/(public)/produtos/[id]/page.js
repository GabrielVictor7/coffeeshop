import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/format";
import { getClienteSession } from "@/lib/session";
import { adicionarProdutoSacola } from "@/actions/sacola";
import { ActionSubmitButton } from "@/components/ui/action-submit-button";

export default async function ProdutoPublicPage({ params, searchParams }) {
  const produto = await prisma.produto.findUnique({ where: { id: params.id } });
  if (!produto) notFound();
  const cliente = getClienteSession();
  const erro = searchParams?.erro;

  return (
    <div className="space-y-6">
      <Link href="/" className="text-sm text-coffee-600 hover:text-coffee-900">← Voltar ao cardápio</Link>

      <div className="max-w-2xl rounded-lg border border-coffee-200 bg-white p-6">
        <p className="text-xs font-medium uppercase tracking-wide text-coffee-500">{produto.categoria}</p>
        <h1 className="mt-2 text-3xl font-semibold text-coffee-900">{produto.nome}</h1>
        {produto.descricao && <p className="mt-3 text-coffee-700">{produto.descricao}</p>}
        <p className="mt-6 text-2xl font-semibold text-coffee-800">{formatPrice(Number(produto.preco))}</p>

        {erro === "indisponivel" && (
          <p className="mt-4 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-800">
            Este produto não está disponível para compra.
          </p>
        )}

        {!produto.ativo ? (
          <p className="mt-6 rounded-md border border-coffee-200 bg-coffee-50 px-3 py-2 text-sm text-coffee-700">
            Este produto está indisponível no momento.
          </p>
        ) : cliente ? (
          <form action={adicionarProdutoSacola} className="mt-6">
            <input type="hidden" name="produtoId" value={produto.id} />
            <ActionSubmitButton
              pendingText="Adicionando..."
              className="rounded-md bg-coffee-700 px-4 py-2 text-sm font-medium text-white hover:bg-coffee-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Adicionar à sacola
            </ActionSubmitButton>
          </form>
        ) : (
          <div className="mt-6 space-y-2">
            <p className="text-sm text-coffee-700">Identifique-se para adicionar produtos à sacola.</p>
            <Link href="/login" className="inline-flex rounded-md bg-coffee-700 px-4 py-2 text-sm font-medium text-white hover:bg-coffee-800">
              Entrar
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
