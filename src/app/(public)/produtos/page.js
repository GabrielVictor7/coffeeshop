import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/format";
import { getClienteSession } from "@/lib/session";
import { adicionarProdutoSacola } from "@/actions/sacola";
import { ActionSubmitButton } from "@/components/ui/action-submit-button";
import { IconArrowRight, IconShoppingBag } from "@/components/ui/icons";

const categoryImages = {
  "Cafés": "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80",
  "Salgados": "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=80",
  "Doces": "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1200&q=80",
};
const fallbackImage = "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80";
function imageForCategory(categoria) { return categoryImages[categoria] || fallbackImage; }

export const metadata = { title: "Cardápio | Âmbar Café" };

export default async function ProdutosPage({ searchParams }) {
  const categoria = typeof searchParams?.categoria === "string" ? searchParams.categoria : "";
  const cliente = getClienteSession();
  const produtos = await prisma.produto.findMany({
    where: { ativo: true, ...(categoria ? { categoria } : {}) },
    orderBy: [{ categoria: "asc" }, { nome: "asc" }],
  });
  const categorias = await prisma.produto.findMany({
    where: { ativo: true },
    select: { categoria: true },
    distinct: ["categoria"],
    orderBy: { categoria: "asc" },
  });

  return (
    <div className="bg-cream-100">
      <section className="border-b border-cream-300 bg-cream-50">
        <div className="container-shell py-14 lg:py-16">
          <p className="section-kicker">Cardápio</p>
          <h1 className="mt-4 font-serif text-4xl tracking-tight text-coffee-900 sm:text-5xl">Nossos cafés e acompanhamentos</h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-coffee-700/80">
            Uma seleção preparada para acompanhar do primeiro gole ao último pedaço. Escolha seu favorito e monte sua sacola.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            <Link href="/produtos" className={`rounded-sm px-4 py-2 text-sm transition ${!categoria ? "bg-coffee-700 text-cream-50" : "border border-cream-300 bg-white text-coffee-700 hover:border-coffee-300"}`}>
              Todos
            </Link>
            {categorias.map((c) => (
              <Link
                key={c.categoria}
                href={`/produtos?categoria=${encodeURIComponent(c.categoria)}`}
                className={`rounded-sm px-4 py-2 text-sm transition ${categoria === c.categoria ? "bg-coffee-700 text-cream-50" : "border border-cream-300 bg-white text-coffee-700 hover:border-coffee-300"}`}
              >
                {c.categoria}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-shell py-12 lg:py-16">
        {produtos.length === 0 ? (
          <div className="rounded-sm border border-dashed border-cream-300 bg-white p-10 text-center text-coffee-700">
            Nenhum produto disponível nesta categoria no momento.
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {produtos.map((produto) => (
              <div key={produto.id} className="group surface-card flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-0.5 hover:shadow-soft">
                <Link href={`/produtos/${produto.id}`} className="relative block aspect-[4/5] overflow-hidden bg-cream-200">
                  <Image
                    src={imageForCategory(produto.categoria)}
                    alt={produto.nome}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-olive-600">{produto.categoria}</p>
                  <Link href={`/produtos/${produto.id}`} className="mt-3 block">
                    <h2 className="font-serif text-xl text-coffee-900 transition hover:text-coffee-700">{produto.nome}</h2>
                  </Link>
                  <p className="mt-2 min-h-[2.75rem] text-sm leading-6 text-coffee-700/80 line-clamp-2">
                    {produto.descricao || "Preparado com cuidado para acompanhar o seu momento."}
                  </p>
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <span className="text-base font-medium text-coffee-800">{formatPrice(Number(produto.preco))}</span>
                    <Link href={`/produtos/${produto.id}`} className="inline-flex items-center gap-1.5 text-sm text-coffee-700 transition hover:text-coffee-900">
                      Detalhes <IconArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                  <div className="mt-5">
                    {cliente ? (
                      <form action={adicionarProdutoSacola}>
                        <input type="hidden" name="produtoId" value={produto.id} />
                        <ActionSubmitButton pendingText="Adicionando..." className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-coffee-700/20 bg-cream-50 px-4 py-2.5 text-sm font-medium text-coffee-800 transition hover:bg-coffee-700 hover:text-cream-50 disabled:opacity-60">
                          <IconShoppingBag className="h-4 w-4" />
                          Adicionar à sacola
                        </ActionSubmitButton>
                      </form>
                    ) : (
                      <Link href="/login" className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-coffee-700/20 bg-cream-50 px-4 py-2.5 text-sm font-medium text-coffee-800 transition hover:bg-coffee-700 hover:text-cream-50">
                        <IconShoppingBag className="h-4 w-4" />
                        Entrar para comprar
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
