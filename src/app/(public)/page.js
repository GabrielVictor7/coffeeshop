export default function HomePage() {
  return (
    <section className="space-y-4">
      <div className="space-y-2">
        <p className="text-sm font-medium uppercase tracking-wide text-coffee-600">Bem-vindo</p>
        <h1 className="text-3xl font-semibold text-coffee-900">Cardápio da cafeteria</h1>
        <p className="max-w-2xl text-coffee-700">
          Setup inicial pronto. As próximas etapas vão conectar este catálogo ao banco e habilitar a sacola e os pedidos.
        </p>
      </div>
      <div className="rounded-lg border border-dashed border-coffee-300 bg-white p-6 text-coffee-700">
        Nenhum produto carregado ainda.
      </div>
    </section>
  );
}
