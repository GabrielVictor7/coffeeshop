import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ClienteForm } from "@/components/clientes/cliente-form";
import { atualizarCliente } from "@/actions/clientes";

export default async function EditarClientePage({ params }) {
  const cliente = await prisma.cliente.findUnique({ where: { id: params.id } });
  if (!cliente) notFound();

  const action = atualizarCliente.bind(null, cliente.id);

  return (
    <div className="space-y-6">
      <div>
        <Link href="/admin/clientes" className="text-sm text-coffee-600 hover:text-coffee-900">← Voltar</Link>
        <h1 className="mt-2 text-2xl font-semibold text-coffee-900">Editar cliente</h1>
        <p className="text-coffee-700">Atualize os dados do cliente.</p>
      </div>
      <div className="max-w-xl">
        <ClienteForm action={action} submitLabel="Salvar alterações" initialData={{ nome: cliente.nome, telefone: cliente.telefone }} />
      </div>
    </div>
  );
}
