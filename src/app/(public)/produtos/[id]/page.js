import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/format";

export default async function ProdutoPublicPage({ params }) {
  const produto = await prisma.produto.findUnique({ where: { id: params.id } });
  if (!produto) notFound();

  return (
    <div className="space-y-6">
      <Link href="/" className="text-sm text-coffee-600 hover:text-coffee-900">← Voltar ao cardápio</Link>

      <div className="max-w-2xl rounded-lg border border-coffee-200 bg-white p-6">
        <p className="text-xs font-medium uppercase tracking-wide text-coffee-500">{produto.categoria}</p>
        <h1 className="mt-2 text-3xl font-semibold text-coffee-900">{produto.nome}</h1>
        {produto.descricao && <p className="mt-3 text-coffee-700">{produto.descricao}</p>}
        <p className="mt-6 text-2xl font-semibold text-coffee-800">{formatPrice(Number(produto.preco))}</p>

        {!produto.ativo ? (
          <p className="mt-6 rounded-md border border-coffee-200 bg-coffee-50 px-3 py-2 text-sm text-coffee-700">
            Este produto está indisponível no momento.
          </p>
        ) : (
          <p className="mt-6 text-sm text-coffee-600">
            Para comprar, use a sacola (disponível nas próximas etapas).
          </p>
        )}
      </div>
    </div>
  );
}
