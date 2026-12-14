import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ProdutoForm } from "@/components/produtos/produto-form";
import { atualizarProduto } from "@/actions/produtos";

export default async function EditarProdutoPage({ params }) {
  const produto = await prisma.produto.findUnique({ where: { id: params.id } });
  if (!produto) notFound();

  const action = atualizarProduto.bind(null, produto.id);

  return (
    <div className="space-y-6">
      <div>
        <Link href="/admin/produtos" className="text-sm text-coffee-600 hover:text-coffee-900">← Voltar</Link>
        <h1 className="mt-2 text-2xl font-semibold text-coffee-900">Editar produto</h1>
        <p className="text-coffee-700">Atualize as informações do produto.</p>
      </div>
      <div className="max-w-2xl">
        <ProdutoForm
          action={action}
          submitLabel="Salvar alterações"
          initialData={{
            nome: produto.nome,
            descricao: produto.descricao ?? "",
            preco: Number(produto.preco),
            categoria: produto.categoria,
            ativo: produto.ativo,
          }}
        />
      </div>
    </div>
  );
}
