export const metadata = { title: "Política de privacidade | Âmbar Café" };

export default function Page() {
  return (
    <div className="bg-cream-100">
      <div className="container-shell py-14 lg:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="section-kicker">Informações</p>
          <h1 className="mt-4 font-serif text-4xl tracking-tight text-coffee-900">Política de privacidade</h1>
          <div className="mt-8 space-y-5 text-base leading-8 text-coffee-700/85">
            <p>Coletamos apenas os dados necessários para identificar clientes e registrar pedidos, como nome e telefone informados no momento da identificação.</p>
            <p>Essas informações são usadas para operacionalizar compras, histórico de pedidos e atendimento. Não vendemos dados pessoais.</p>
            <p>Em caso de dúvidas sobre seus dados, entre em contato pelos canais disponíveis na página de contato.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
