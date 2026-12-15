export const metadata = { title: "Termos de uso | Âmbar Café" };

export default function Page() {
  return (
    <div className="bg-cream-100">
      <div className="container-shell py-14 lg:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="section-kicker">Informações</p>
          <h1 className="mt-4 font-serif text-4xl tracking-tight text-coffee-900">Termos de uso</h1>
          <div className="mt-8 space-y-5 text-base leading-8 text-coffee-700/85">
            <p>Ao utilizar este site, você concorda em fornecer informações verdadeiras ao se identificar e ao realizar pedidos.</p>
            <p>Os produtos, preços e disponibilidade exibidos no cardápio podem ser atualizados pela cafeteria. O valor do pedido é confirmado no momento da finalização.</p>
            <p>O uso indevido do site ou de informações de terceiros não é permitido.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
