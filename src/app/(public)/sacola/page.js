import Link from "next/link";
import { getClienteSession } from "@/lib/session";

export default function SacolaPage() {
  const cliente = getClienteSession();

  if (!cliente) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold text-coffee-900">Sua sacola</h1>
        <p className="text-coffee-700">Identifique-se para acessar sua sacola.</p>
        <Link href="/login" className="inline-flex rounded-md bg-coffee-700 px-4 py-2 text-sm font-medium text-white hover:bg-coffee-800">
          Entrar
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold text-coffee-900">Sua sacola</h1>
      <p className="text-coffee-700">Olá, {cliente.nome}. A sacola será implementada na próxima etapa.</p>
    </div>
  );
}
