import Link from "next/link";
import { ClienteForm } from "@/components/clientes/cliente-form";
import { criarCliente } from "@/actions/clientes";

export default function NovoClientePage() {
  return (
    <div className="space-y-6">
      <div>
        <Link href="/admin/clientes" className="text-sm text-coffee-600 hover:text-coffee-900">← Voltar</Link>
        <h1 className="mt-2 text-2xl font-semibold text-coffee-900">Novo cliente</h1>
        <p className="text-coffee-700">Cadastre um cliente.</p>
      </div>
      <div className="max-w-xl">
        <ClienteForm action={criarCliente} submitLabel="Criar cliente" />
      </div>
    </div>
  );
}
