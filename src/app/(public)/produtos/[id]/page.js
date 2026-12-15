import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/format";
import { getClienteSession } from "@/lib/session";
import { adicionarProdutoSacola } from "@/actions/sacola";
import { ActionSubmitButton } from "@/components/ui/action-submit-button";
import { IconArrowRight, IconShield, IconTruck } from "@/components/ui/icons";

const categoryImages = {
  "Cafés": "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1400&q=80",
  "Salgados": "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1400&q=80",
  "Doces": "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1400&q=80",
};
const fallbackImage = "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=80";
function imageForCategory(categoria) { return categoryImages[categoria] || fallbackImage; }

export default async function ProdutoPublicPage({ params, searchParams }) {
  const produto = await prisma.produto.findUnique({ where: { id: params.id } });
  if (!produto) notFound();
  const cliente = getClienteSession();
  const erro = searchParams?.erro;

  return (
    <div className="bg-cream-100">
      <div className="container-shell py-10 lg:py-14">
        <Link href="/produtos" className="inline-flex items-center gap-2 text-sm text-coffee-700 transition hover:text-coffee-900">
          <span aria-hidden="true">←</span> Voltar ao cardápio
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-cream-300 bg-cream-200">
            <Image
              src={imageForCategory(produto.categoria)}
              alt={produto.nome}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div className="flex flex-col justify-center py-2">
            <p className="section-kicker">{produto.categoria}</p>
            <h1 className="mt-4 font-serif text-4xl tracking-tight text-coffee-900 sm:text-5xl">{produto.nome}</h1>
            <p className="mt-6 text-base leading-8 text-coffee-700/85">
              {produto.descricao || "Preparado com cuidado, com ingredientes selecionados para uma experiência acolhedora."}
            </p>
            <p className="mt-8 font-serif text-3xl text-coffee-800">{formatPrice(Number(produto.preco))}</p>

            {erro === "indisponivel" && (
              <p className="mt-6 rounded-sm border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
                Este produto não está disponível para compra no momento.
              </p>
            )}

            <div className="mt-8">
              {!produto.ativo ? (
                <div className="rounded-sm border border-cream-300 bg-cream-50 px-4 py-4 text-sm text-coffee-700">
                  Este produto está indisponível no momento.
                </div>
              ) : cliente ? (
                <form action={adicionarProdutoSacola} className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                  <input type="hidden" name="produtoId" value={produto.id} />
                  <ActionSubmitButton
                    pendingText="Adicionando..."
                    className="btn-primary w-full sm:w-auto"
                  >
                    Adicionar à sacola
                    <IconArrowRight className="h-4 w-4" />
                  </ActionSubmitButton>
                  <Link href="/sacola" className="text-sm font-medium text-coffee-700 underline decoration-cream-300 underline-offset-4 transition hover:text-coffee-900">
                    Ver sacola
                  </Link>
                </form>
              ) : (
                <div className="rounded-sm border border-cream-300 bg-white p-5">
                  <p className="text-sm leading-7 text-coffee-700">Identifique-se para adicionar produtos à sacola e finalizar sua compra.</p>
                  <Link href="/login" className="btn-primary mt-4">
                    Entrar para comprar
                  </Link>
                </div>
              )}
            </div>

            <div className="mt-10 grid gap-4 border-t border-cream-300 pt-8 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <IconShield className="mt-0.5 h-5 w-5 shrink-0 text-olive-600" />
                <div>
                  <p className="text-sm font-medium text-coffee-900">Compra segura</p>
                  <p className="mt-1 text-sm leading-6 text-coffee-700/75">Seus dados são usados apenas para identificar seu pedido.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <IconTruck className="mt-0.5 h-5 w-5 shrink-0 text-olive-600" />
                <div>
                  <p className="text-sm font-medium text-coffee-900">Retirada e acompanhamento</p>
                  <p className="mt-1 text-sm leading-6 text-coffee-700/75">Acompanhe o status do pedido pela sua conta.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
