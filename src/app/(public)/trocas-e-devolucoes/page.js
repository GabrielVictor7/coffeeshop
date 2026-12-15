export const metadata = { title: "Trocas e devoluções | Âmbar Café" };

export default function Page() {
  return (
    <div className="bg-cream-100">
      <div className="container-shell py-14 lg:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="section-kicker">Informações</p>
          <h1 className="mt-4 font-serif text-4xl tracking-tight text-coffee-900">Trocas e devoluções</h1>
          <div className="mt-8 space-y-5 text-base leading-8 text-coffee-700/85">
            <p>Se houver qualquer problema com seu pedido, entre em contato com a cafeteria o quanto antes, informando o número do pedido.</p>
            <p>Por se tratar de alimentos e bebidas, pedidos preparados seguem avaliação conforme a situação apresentada e as condições do produto.</p>
            <p>Nosso time fará a análise com atenção para oferecer a melhor solução possível.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
