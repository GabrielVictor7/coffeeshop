import Link from "next/link";
import { ProdutoForm } from "@/components/produtos/produto-form";
import { criarProduto } from "@/actions/produtos";

export default function NovoProdutoPage() {
  return (
    <div className="space-y-6">
      <div>
        <Link href="/admin/produtos" className="text-sm text-coffee-600 hover:text-coffee-900">← Voltar</Link>
        <h1 className="mt-2 text-2xl font-semibold text-coffee-900">Novo produto</h1>
        <p className="text-coffee-700">Cadastre um item do cardápio.</p>
      </div>
      <div className="max-w-2xl">
        <ProdutoForm action={criarProduto} submitLabel="Criar produto" />
      </div>
    </div>
  );
}
