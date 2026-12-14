import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/format";

export default async function AdminProdutoDetalhePage({ params }) {
  const produto = await prisma.produto.findUnique({ where: { id: params.id } });
  if (!produto) notFound();

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <Link href="/admin/produtos" className="text-sm text-coffee-600 hover:text-coffee-900">← Voltar</Link>
          <h1 className="mt-2 text-2xl font-semibold text-coffee-900">{produto.nome}</h1>
          <p className="text-coffee-700">Detalhes do produto.</p>
        </div>
        <Link
          href={`/admin/produtos/${produto.id}/editar`}
          className="rounded-md bg-coffee-700 px-4 py-2 text-sm font-medium text-white hover:bg-coffee-800"
        >
          Editar
        </Link>
      </div>

      <div className="max-w-2xl rounded-lg border border-coffee-200 bg-white p-6">
        <dl className="grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-sm text-coffee-600">Nome</dt>
            <dd className="font-medium text-coffee-900">{produto.nome}</dd>
          </div>
          <div>
            <dt className="text-sm text-coffee-600">Categoria</dt>
            <dd className="font-medium text-coffee-900">{produto.categoria}</dd>
          </div>
          <div>
            <dt className="text-sm text-coffee-600">Preço</dt>
            <dd className="font-medium text-coffee-900">{formatPrice(Number(produto.preco))}</dd>
          </div>
          <div>
            <dt className="text-sm text-coffee-600">Status</dt>
            <dd className="font-medium text-coffee-900">{produto.ativo ? "Ativo" : "Inativo"}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-sm text-coffee-600">Descrição</dt>
            <dd className="text-coffee-900">{produto.descricao || "—"}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
