"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

const STATUS_VALIDOS = ["RECEBIDO", "EM_PREPARO", "PRONTO", "ENTREGUE", "CANCELADO"];

export async function atualizarStatusPedido(formData) {
  const id = String(formData.get("id") || "");
  const status = String(formData.get("status") || "");

  if (!id || !STATUS_VALIDOS.includes(status)) {
    redirect("/admin/pedidos?erro=acao");
  }

  try {
    await prisma.pedido.update({ where: { id }, data: { status } });
  } catch {
    redirect("/admin/pedidos?erro=acao");
  }

  revalidatePath("/admin/pedidos");
  revalidatePath(`/admin/pedidos/${id}`);
  revalidatePath("/pedidos");
  revalidatePath(`/pedidos/${id}`);
  redirect("/admin/pedidos?ok=status");
}

export async function cancelarPedido(formData) {
  const id = String(formData.get("id") || "");
  if (!id) redirect("/admin/pedidos?erro=acao");

  try {
    await prisma.pedido.update({ where: { id }, data: { status: "CANCELADO" } });
  } catch {
    redirect("/admin/pedidos?erro=acao");
  }

  revalidatePath("/admin/pedidos");
  revalidatePath(`/admin/pedidos/${id}`);
  revalidatePath("/pedidos");
  revalidatePath(`/pedidos/${id}`);
  redirect("/admin/pedidos?ok=cancelado");
}
