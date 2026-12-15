import { getClienteSession } from "@/lib/session";
import { identificarCliente, sairCliente } from "@/actions/clientes";
import { ClienteForm } from "@/components/clientes/cliente-form";
import { ActionSubmitButton } from "@/components/ui/action-submit-button";

export const metadata = { title: "Entrar | Âmbar Café" };

export default function LoginPage() {
  const cliente = getClienteSession();
  if (cliente) {
    return (
      <div className="bg-cream-100">
        <div className="container-shell py-16 lg:py-20">
          <div className="mx-auto max-w-lg rounded-sm border border-cream-300 bg-white p-8 shadow-card sm:p-10">
            <p className="section-kicker">Sua conta</p>
            <h1 className="mt-4 font-serif text-3xl text-coffee-900">Você já está identificado</h1>
            <p className="mt-4 text-sm leading-7 text-coffee-700/80">
              Comprando como <span className="font-medium text-coffee-900">{cliente.nome}</span> ({cliente.telefone}).
            </p>
            <form action={sairCliente} className="mt-8">
              <ActionSubmitButton pendingText="Saindo..." className="btn-secondary">
                Sair da conta
              </ActionSubmitButton>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-cream-100">
      <div className="container-shell grid gap-10 py-14 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-20">
        <div className="max-w-lg">
          <p className="section-kicker">Identificação</p>
          <h1 className="mt-4 font-serif text-4xl tracking-tight text-coffee-900 sm:text-5xl">Entre para fazer seu pedido</h1>
          <p className="mt-6 text-base leading-8 text-coffee-700/80">
            Informe seu nome e telefone para montar sua sacola e acompanhar seus pedidos. Se você já tem cadastro, vamos reconhecer você pelo telefone.
          </p>
          <div className="mt-10 space-y-4 border-t border-cream-300 pt-8 text-sm text-coffee-700/80">
            <p className="flex gap-3"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-olive-500" />Sem senha: identificação simples e rápida.</p>
            <p className="flex gap-3"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-olive-500" />Seus dados são usados apenas para seus pedidos.</p>
          </div>
        </div>
        <div className="mx-auto w-full max-w-lg">
          <ClienteForm action={identificarCliente} submitLabel="Continuar" />
        </div>
      </div>
    </div>
  );
}
