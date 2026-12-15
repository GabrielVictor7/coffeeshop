export const metadata = { title: "Entrega e frete | Âmbar Café" };

export default function Page() {
  return (
    <div className="bg-cream-100">
      <div className="container-shell py-14 lg:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="section-kicker">Informações</p>
          <h1 className="mt-4 font-serif text-4xl tracking-tight text-coffee-900">Entrega e frete</h1>
          <div className="mt-8 space-y-5 text-base leading-8 text-coffee-700/85">
            <p>As condições de retirada ou entrega são informadas pela cafeteria conforme disponibilidade e região de atendimento.</p>
            <p>Ao finalizar um pedido, acompanhe o status pela área &quot;Seus pedidos&quot; usando seu nome e telefone.</p>
            <p>Para dúvidas sobre prazos ou disponibilidade, consulte a página de contato.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
