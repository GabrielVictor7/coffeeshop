import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/format";
import { IconArrowRight, IconCoffee, IconLeaf, IconShield, IconTruck } from "@/components/ui/icons";

const categoryImages = {
  "Cafés": "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80",
  "Salgados": "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=80",
  "Doces": "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1200&q=80",
};

const fallbackImage = "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80";

function imageForCategory(categoria) {
  return categoryImages[categoria] || fallbackImage;
}

export default async function HomePage() {
  const produtos = await prisma.produto.findMany({
    where: { ativo: true },
    orderBy: [{ categoria: "asc" }, { nome: "asc" }],
  });

  const destaques = produtos.slice(0, 4);
  const categorias = [...new Set(produtos.map((p) => p.categoria))];

  return (
    <div>
      <section className="relative overflow-hidden border-b border-cream-300 bg-coffee-900 text-cream-50">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1800&q=80"
            alt="Xícara de café em ambiente aconchegante"
            fill
            priority
            className="object-cover object-center opacity-45"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-coffee-900/90 via-coffee-900/70 to-coffee-900/30" />
        </div>
        <div className="container-shell relative grid min-h-[72vh] items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
          <div className="max-w-xl">
            <p className="section-kicker text-sand-300">Cafeteria artesanal</p>
            <h1 className="mt-5 font-serif text-4xl leading-[1.1] tracking-tight text-cream-50 sm:text-5xl lg:text-6xl">
              O sabor que transforma a sua pausa.
            </h1>
            <p className="mt-6 max-w-lg text-base leading-8 text-cream-100/85 sm:text-lg">
              Cafés especiais, receitas artesanais e um ambiente pensado para desacelerar. Descubra uma experiência de café com mais calma e personalidade.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link href="/produtos" className="btn-primary bg-sand-300 text-coffee-900 hover:bg-sand-200">
                Conheça nossos cafés
                <IconArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/#sobre" className="btn-secondary border-cream-100/30 text-cream-50 hover:bg-cream-50/10 hover:border-cream-100/60">
                Sobre a marca
              </Link>
            </div>
            <div className="mt-12 flex flex-wrap gap-8 border-t border-cream-100/15 pt-8 text-sm text-cream-100/80">
              <div>
                <p className="font-serif text-2xl text-sand-200">Especial</p>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-cream-100/60">Seleção de grãos</p>
              </div>
              <div>
                <p className="font-serif text-2xl text-sand-200">Artesanal</p>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-cream-100/60">Feito com cuidado</p>
              </div>
              <div>
                <p className="font-serif text-2xl text-sand-200">Aconchego</p>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-cream-100/60">Em cada xícara</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-cream-300 bg-cream-50">
        <div className="container-shell grid gap-6 py-8 sm:grid-cols-3">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-olive-100 text-olive-600">
              <IconCoffee className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-coffee-900">Cafés selecionados</p>
              <p className="mt-1 text-sm leading-6 text-coffee-700/80">Sabores equilibrados para o seu ritual diário.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-olive-100 text-olive-600">
              <IconLeaf className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-coffee-900">Ingredientes de verdade</p>
              <p className="mt-1 text-sm leading-6 text-coffee-700/80">Receitas simples, com qualidade que se percebe.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-olive-100 text-olive-600">
              <IconShield className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-coffee-900">Pedido fácil e seguro</p>
              <p className="mt-1 text-sm leading-6 text-coffee-700/80">Monte sua sacola e acompanhe seu pedido no site.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="produtos" className="container-shell py-16 lg:py-20">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="section-kicker">Nossos produtos</p>
            <h2 className="section-title mt-4">Escolhas feitas para bons momentos</h2>
            <p className="mt-4 text-base leading-7 text-coffee-700/80">
              Do espresso ao acompanhamento perfeito, cada item do nosso cardápio foi pensado para uma experiência acolhedora.
            </p>
          </div>
          <Link href="/produtos" className="inline-flex items-center gap-2 text-sm font-medium text-coffee-800 transition hover:text-olive-600">
            Ver cardápio completo
            <IconArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {destaques.length === 0 ? (
          <div className="mt-10 rounded-sm border border-dashed border-cream-300 bg-white p-10 text-center text-coffee-700">
            Nosso cardápio está sendo preparado. Volte em breve para novidades.
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {destaques.map((produto) => (
              <Link
                key={produto.id}
                href={`/produtos/${produto.id}`}
                className="group surface-card overflow-hidden transition duration-300 hover:-translate-y-0.5 hover:shadow-soft"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-cream-200">
                  <Image
                    src={imageForCategory(produto.categoria)}
                    alt={produto.nome}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  />
                </div>
                <div className="p-5">
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-olive-600">{produto.categoria}</p>
                  <h3 className="mt-3 font-serif text-xl text-coffee-900">{produto.nome}</h3>
                  <p className="mt-2 min-h-[2.75rem] text-sm leading-6 text-coffee-700/80 line-clamp-2">
                    {produto.descricao || "Preparado com cuidado para acompanhar o seu momento."}
                  </p>
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <span className="text-base font-medium text-coffee-800">{formatPrice(Number(produto.preco))}</span>
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-coffee-700 transition group-hover:text-coffee-900">
                      Ver detalhes
                      <IconArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {categorias.length > 0 && (
        <section className="border-y border-cream-300 bg-cream-50 py-16 lg:py-20">
          <div className="container-shell">
            <div className="max-w-xl">
              <p className="section-kicker">Categorias</p>
              <h2 className="section-title mt-4">Encontre o seu sabor</h2>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {categorias.map((categoria) => (
                <Link
                  key={categoria}
                  href={`/produtos?categoria=${encodeURIComponent(categoria)}`}
                  className="group relative min-h-[220px] overflow-hidden rounded-sm border border-cream-300 bg-coffee-900"
                >
                  <Image
                    src={imageForCategory(categoria)}
                    alt={categoria}
                    fill
                    className="object-cover opacity-70 transition duration-500 group-hover:scale-[1.02] group-hover:opacity-60"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-coffee-900/75 via-coffee-900/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-sand-200">Categoria</p>
                    <div className="mt-2 flex items-center justify-between gap-4">
                      <h3 className="font-serif text-2xl text-cream-50">{categoria}</h3>
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-cream-100/30 text-cream-50 transition group-hover:bg-cream-50/10">
                        <IconArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="sobre" className="container-shell grid gap-10 py-16 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-24">
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-cream-200">
            <Image
              src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1200&q=80"
              alt="Preparo de café artesanal"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="absolute -bottom-5 -right-3 hidden bg-cream-50 p-5 shadow-soft sm:block lg:-right-6">
            <p className="font-serif text-3xl text-coffee-800">Âmbar</p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-olive-600">Café com identidade</p>
          </div>
        </div>
        <div className="max-w-xl">
          <p className="section-kicker">Sobre a marca</p>
          <h2 className="section-title mt-4">Um convite para desacelerar</h2>
          <p className="mt-6 text-base leading-8 text-coffee-700/85">
            A Âmbar Café nasceu do desejo de valorizar os pequenos rituais. Acreditamos que uma boa xícara de café vai além do sabor: ela cria pausa, conversa e conforto.
          </p>
          <p className="mt-4 text-base leading-8 text-coffee-700/85">
            Nosso cardápio reúne cafés e acompanhamentos preparados com atenção aos detalhes, em uma experiência simples, acolhedora e fácil de pedir.
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <div className="border-t border-cream-300 pt-4">
              <p className="text-sm font-medium text-coffee-900">Seleção cuidadosa</p>
              <p className="mt-2 text-sm leading-6 text-coffee-700/80">Produtos escolhidos para entregar qualidade e consistência.</p>
            </div>
            <div className="border-t border-cream-300 pt-4">
              <p className="text-sm font-medium text-coffee-900">Experiência acolhedora</p>
              <p className="mt-2 text-sm leading-6 text-coffee-700/80">Do cardápio ao pedido, tudo pensado para ser simples e agradável.</p>
            </div>
          </div>
          <Link href="/contato" className="btn-secondary mt-10">
            Fale conosco
          </Link>
        </div>
      </section>

      <section className="bg-coffee-800 text-cream-50">
        <div className="container-shell grid gap-8 py-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="section-kicker text-sand-300">Seu próximo café</p>
            <h2 className="mt-4 font-serif text-3xl tracking-tight sm:text-4xl">Peça seus favoritos com alguns cliques.</h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-cream-100/80">
              Explore o cardápio, monte sua sacola e acompanhe seus pedidos em um só lugar.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row lg:justify-end">
            <Link href="/produtos" className="btn-primary bg-sand-300 text-coffee-900 hover:bg-sand-200">Ver produtos</Link>
            <Link href="/sacola" className="btn-secondary border-cream-100/30 text-cream-50 hover:bg-cream-50/10">
              <IconTruck className="h-4 w-4" />
              Ir para a sacola
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
