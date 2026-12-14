import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";

export default async function AdminClienteDetalhePage({ params }) {
  const cliente = await prisma.cliente.findUnique({
    where: { id: params.id },
    include: { _count: { select: { pedidos: true } } },
  });
  if (!cliente) notFound();

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <Link href="/admin/clientes" className="text-sm text-coffee-600 hover:text-coffee-900">← Voltar</Link>
          <h1 className="mt-2 text-2xl font-semibold text-coffee-900">{cliente.nome}</h1>
          <p className="text-coffee-700">Detalhes do cliente.</p>
        </div>
        <Link href={`/admin/clientes/${cliente.id}/editar`} className="rounded-md bg-coffee-700 px-4 py-2 text-sm font-medium text-white hover:bg-coffee-800">
          Editar
        </Link>
      </div>

      <div className="max-w-xl rounded-lg border border-coffee-200 bg-white p-6">
        <dl className="grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-sm text-coffee-600">Nome</dt>
            <dd className="font-medium text-coffee-900">{cliente.nome}</dd>
          </div>
          <div>
            <dt className="text-sm text-coffee-600">Telefone</dt>
            <dd className="font-medium text-coffee-900">{cliente.telefone}</dd>
          </div>
          <div>
            <dt className="text-sm text-coffee-600">Pedidos</dt>
            <dd className="font-medium text-coffee-900">{cliente._count.pedidos}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
