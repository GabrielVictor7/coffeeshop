import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/format";

export default async function HomePage() {
  const produtos = await prisma.produto.findMany({
    where: { ativo: true },
    orderBy: [{ categoria: "asc" }, { nome: "asc" }],
  });

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <p className="text-sm font-medium uppercase tracking-wide text-coffee-600">Cardápio</p>
        <h1 className="text-3xl font-semibold text-coffee-900">Escolha seu café</h1>
        <p className="max-w-2xl text-coffee-700">
          Produtos frescos, preparados para o seu momento.
        </p>
      </div>

      {produtos.length === 0 ? (
        <div className="rounded-lg border border-dashed border-coffee-300 bg-white p-6 text-coffee-700">
          Nenhum produto disponível no momento.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {produtos.map((produto) => (
            <Link
              key={produto.id}
              href={`/produtos/${produto.id}`}
              className="rounded-lg border border-coffee-200 bg-white p-5 transition hover:border-coffee-400"
            >
              <p className="text-xs font-medium uppercase tracking-wide text-coffee-500">{produto.categoria}</p>
              <h2 className="mt-2 text-lg font-semibold text-coffee-900">{produto.nome}</h2>
              {produto.descricao && (
                <p className="mt-2 line-clamp-2 text-sm text-coffee-700">{produto.descricao}</p>
              )}
              <p className="mt-4 font-medium text-coffee-800">{formatPrice(Number(produto.preco))}</p>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
