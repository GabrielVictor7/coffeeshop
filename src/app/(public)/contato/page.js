import Link from "next/link";
import { IconMail, IconClock, IconMapPin } from "@/components/ui/icons";

export const metadata = { title: "Contato | Âmbar Café" };

export default function ContatoPage() {
  return (
    <div className="bg-cream-100">
      <div className="container-shell py-14 lg:py-20">
        <div className="max-w-2xl">
          <p className="section-kicker">Contato</p>
          <h1 className="mt-4 font-serif text-4xl tracking-tight text-coffee-900 sm:text-5xl">Vamos conversar</h1>
          <p className="mt-5 text-base leading-8 text-coffee-700/80">
            Dúvidas sobre pedidos, cardápio ou atendimento? Estamos por aqui para ajudar.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <div className="surface-card p-7">
            <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-olive-100 text-olive-600">
              <IconMail className="h-5 w-5" />
            </div>
            <h2 className="mt-5 font-serif text-2xl text-coffee-900">Mensagem</h2>
            <p className="mt-3 text-sm leading-7 text-coffee-700/80">Envie sua dúvida pelo canal de atendimento da loja.</p>
            <p className="mt-4 text-sm font-medium text-coffee-800">contato@ambarcafe.com.br</p>
          </div>
          <div className="surface-card p-7">
            <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-olive-100 text-olive-600">
              <IconClock className="h-5 w-5" />
            </div>
            <h2 className="mt-5 font-serif text-2xl text-coffee-900">Horários</h2>
            <p className="mt-3 text-sm leading-7 text-coffee-700/80">Nosso atendimento segue o horário de funcionamento da cafeteria.</p>
            <p className="mt-4 text-sm font-medium text-coffee-800">Segunda a sábado, 08h às 19h</p>
          </div>
          <div className="surface-card p-7">
            <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-olive-100 text-olive-600">
              <IconMapPin className="h-5 w-5" />
            </div>
            <h2 className="mt-5 font-serif text-2xl text-coffee-900">Pedidos</h2>
            <p className="mt-3 text-sm leading-7 text-coffee-700/80">Faça seu pedido pelo site e acompanhe o status pela sua conta.</p>
            <Link href="/pedidos" className="mt-4 inline-flex text-sm font-medium text-coffee-800 underline decoration-cream-300 underline-offset-4">Acompanhar pedidos</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
