import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { getClienteSession } from "@/lib/session";
import { formatPrice } from "@/lib/format";
import {
  atualizarQuantidadeItemSacola,
  removerItemSacola,
  finalizarSacola,
} from "@/actions/sacola";
import { ActionSubmitButton } from "@/components/ui/action-submit-button";
import { IconArrowRight, IconShield } from "@/components/ui/icons";

const categoryImages = {
  "Cafés": "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=400&q=70",
  "Salgados": "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=400&q=70",
  "Doces": "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=400&q=70",
};
const fallbackImage = "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=400&q=70";
function imageForCategory(categoria) { return categoryImages[categoria] || fallbackImage; }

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
      <div className="bg-cream-100">
        <div className="container-shell py-16 lg:py-20">
          <div className="mx-auto max-w-lg rounded-sm border border-cream-300 bg-white p-10 text-center shadow-card">
            <p className="section-kicker">Sacola</p>
            <h1 className="mt-4 font-serif text-3xl text-coffee-900">Identifique-se para continuar</h1>
            <p className="mt-4 text-sm leading-7 text-coffee-700/80">Para montar sua sacola e finalizar seu pedido, precisamos saber quem é você.</p>
            <Link href="/login" className="btn-primary mt-8">Entrar</Link>
          </div>
        </div>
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
    <div className="bg-cream-100">
      <div className="container-shell py-12 lg:py-16">
        <p className="section-kicker">Sua sacola</p>
        <h1 className="mt-4 font-serif text-4xl tracking-tight text-coffee-900">Revise seu pedido</h1>
        <p className="mt-3 text-coffee-700/80">Confira os itens antes de finalizar a compra.</p>

        {ok && mensagens[ok] && (
          <p className="mt-6 rounded-sm border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">{mensagens[ok]}</p>
        )}
        {erro && (
          <p className="mt-6 rounded-sm border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">{erros[erro] || "Ocorreu um erro."}</p>
        )}

        {itens.length === 0 ? (
          <div className="mt-10 rounded-sm border border-dashed border-cream-300 bg-white p-12 text-center">
            <p className="font-serif text-2xl text-coffee-900">Sua sacola está vazia</p>
            <p className="mt-3 text-sm leading-7 text-coffee-700/80">Que tal escolher algo especial no nosso cardápio?</p>
            <Link href="/produtos" className="btn-primary mt-8">
              Ver produtos
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_360px] lg:items-start">
            <div className="space-y-4">
              {itens.map((item) => {
                const preco = Number(item.produto.preco);
                const subtotal = preco * item.quantidade;
                return (
                  <div key={item.id} className="surface-card flex gap-4 p-4 sm:gap-5 sm:p-5">
                    <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-sm bg-cream-200 sm:h-32 sm:w-28">
                      <Image src={imageForCategory(item.produto.categoria)} alt={item.produto.nome} fill className="object-cover" sizes="112px" />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-[11px] uppercase tracking-[0.14em] text-olive-600">{item.produto.categoria}</p>
                          <Link href={`/produtos/${item.produtoId}`} className="mt-1 block font-serif text-xl text-coffee-900 hover:text-coffee-700">
                            {item.produto.nome}
                          </Link>
                          {!item.produto.ativo && <p className="mt-1 text-xs text-amber-700">Produto indisponível</p>}
                        </div>
                        <p className="shrink-0 text-sm font-medium text-coffee-800">{formatPrice(subtotal)}</p>
                      </div>
                      <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-4">
                        <div className="flex items-center gap-3">
                          <form action={atualizarQuantidadeItemSacola}>
                            <input type="hidden" name="itemId" value={item.id} />
                            <input type="hidden" name="quantidade" value={Math.max(1, item.quantidade - 1)} />
                            <ActionSubmitButton pendingText="..." className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-cream-300 text-coffee-800 transition hover:bg-cream-100 disabled:opacity-60" aria-label="Diminuir quantidade">-</ActionSubmitButton>
                          </form>
                          <span className="min-w-6 text-center text-sm text-coffee-900">{item.quantidade}</span>
                          <form action={atualizarQuantidadeItemSacola}>
                            <input type="hidden" name="itemId" value={item.id} />
                            <input type="hidden" name="quantidade" value={item.quantidade + 1} />
                            <ActionSubmitButton pendingText="..." className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-cream-300 text-coffee-800 transition hover:bg-cream-100 disabled:opacity-60" aria-label="Aumentar quantidade">+</ActionSubmitButton>
                          </form>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-xs text-coffee-600">{formatPrice(preco)} un.</span>
                          <form action={removerItemSacola}>
                            <input type="hidden" name="itemId" value={item.id} />
                            <ActionSubmitButton pendingText="Removendo..." className="text-sm text-coffee-600 underline decoration-cream-300 underline-offset-4 transition hover:text-red-700 disabled:opacity-60">Remover</ActionSubmitButton>
                          </form>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="surface-card p-6 lg:sticky lg:top-28">
              <h2 className="font-serif text-2xl text-coffee-900">Resumo</h2>
              <div className="mt-6 space-y-3 border-b border-cream-300 pb-5 text-sm">
                <div className="flex items-center justify-between text-coffee-700">
                  <span>Itens</span>
                  <span>{itens.reduce((a, i) => a + i.quantidade, 0)}</span>
                </div>
                <div className="flex items-center justify-between text-coffee-700">
                  <span>Subtotal</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between">
                <span className="text-base font-medium text-coffee-900">Total</span>
                <span className="font-serif text-2xl text-coffee-800">{formatPrice(total)}</span>
              </div>
              <form action={finalizarSacola} className="mt-8">
                <ActionSubmitButton pendingText="Finalizando..." className="btn-primary w-full">
                  Finalizar compra
                </ActionSubmitButton>
              </form>
              <Link href="/produtos" className="btn-secondary mt-3 w-full">
                Continuar comprando
              </Link>
              <p className="mt-6 flex items-start gap-2 text-xs leading-6 text-coffee-600">
                <IconShield className="mt-0.5 h-4 w-4 shrink-0 text-olive-600" />
                <span>Seus dados são usados apenas para identificar e acompanhar seu pedido.</span>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
