import { redirect } from "next/navigation";
import { getClienteSession } from "@/lib/session";
import { identificarCliente, sairCliente } from "@/actions/clientes";
import { ClienteForm } from "@/components/clientes/cliente-form";
import { ActionSubmitButton } from "@/components/ui/action-submit-button";

export default function LoginPage() {
  const cliente = getClienteSession();
  if (cliente) {
    return (
      <div className="mx-auto max-w-xl space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-coffee-900">Você já está identificado</h1>
          <p className="text-coffee-700">Comprando como <span className="font-medium">{cliente.nome}</span> ({cliente.telefone}).</p>
        </div>
        <form action={sairCliente}>
          <ActionSubmitButton pendingText="Saindo..." className="rounded-md border border-coffee-300 px-4 py-2 text-sm text-coffee-800 hover:bg-coffee-50 disabled:opacity-60">
            Sair
          </ActionSubmitButton>
        </form>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-wide text-coffee-600">Identificação</p>
        <h1 className="mt-2 text-2xl font-semibold text-coffee-900">Entrar para comprar</h1>
        <p className="text-coffee-700">Informe seu nome e telefone. Se você já tiver cadastro, vamos reconhecer você.</p>
      </div>
      <ClienteForm action={identificarCliente} submitLabel="Continuar" />
    </div>
  );
}
