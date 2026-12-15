"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getClienteSession } from "@/lib/session";
import { quantidadeSchema } from "@/lib/validations";

async function getSacolaAberta(clienteId) {
  const existente = await prisma.sacola.findFirst({
    where: { clienteId, status: "ABERTA" },
    orderBy: { criadoEm: "desc" },
  });
  if (existente) return existente;
  return prisma.sacola.create({ data: { clienteId, status: "ABERTA" } });
}

function requireCliente() {
  const cliente = getClienteSession();
  if (!cliente?.id) redirect("/login");
  return cliente;
}

export async function adicionarProdutoSacola(formData) {
  const cliente = requireCliente();
  const produtoId = String(formData.get("produtoId") || "");
  if (!produtoId) redirect("/");

  const produto = await prisma.produto.findUnique({
    where: { id: produtoId },
    select: { id: true, ativo: true },
  });
  if (!produto || !produto.ativo) {
    redirect(`/produtos/${produtoId}?erro=indisponivel`);
  }

  const sacola = await getSacolaAberta(cliente.id);
  const existente = await prisma.itemSacola.findUnique({
    where: { sacolaId_produtoId: { sacolaId: sacola.id, produtoId: produto.id } },
    select: { id: true, quantidade: true },
  });

  if (existente) {
    await prisma.itemSacola.update({
      where: { id: existente.id },
      data: { quantidade: existente.quantidade + 1 },
    });
  } else {
    await prisma.itemSacola.create({
      data: { sacolaId: sacola.id, produtoId: produto.id, quantidade: 1 },
    });
  }

  revalidatePath("/sacola");
  redirect("/sacola?ok=adicionado");
}

export async function atualizarQuantidadeItemSacola(formData) {
  const cliente = requireCliente();
  const itemId = String(formData.get("itemId") || "");
  const parsed = quantidadeSchema.safeParse(formData.get("quantidade"));
  if (!itemId || !parsed.success) {
    redirect("/sacola?erro=quantidade");
  }

  const item = await prisma.itemSacola.findUnique({
    where: { id: itemId },
    include: { sacola: { select: { clienteId: true, status: true } } },
  });
  if (!item || item.sacola.clienteId !== cliente.id || item.sacola.status !== "ABERTA") {
    redirect("/sacola?erro=acao");
  }

  await prisma.itemSacola.update({
    where: { id: itemId },
    data: { quantidade: parsed.data },
  });

  revalidatePath("/sacola");
  redirect("/sacola?ok=atualizado");
}

export async function removerItemSacola(formData) {
  const cliente = requireCliente();
  const itemId = String(formData.get("itemId") || "");
  if (!itemId) redirect("/sacola?erro=acao");

  const item = await prisma.itemSacola.findUnique({
    where: { id: itemId },
    include: { sacola: { select: { clienteId: true, status: true } } },
  });
  if (!item || item.sacola.clienteId !== cliente.id || item.sacola.status !== "ABERTA") {
    redirect("/sacola?erro=acao");
  }

  await prisma.itemSacola.delete({ where: { id: itemId } });
  revalidatePath("/sacola");
  redirect("/sacola?ok=removido");
}

export async function finalizarSacola() {
  const cliente = requireCliente();

  const sacola = await prisma.sacola.findFirst({
    where: { clienteId: cliente.id, status: "ABERTA" },
    include: { itens: { include: { produto: true } } },
  });

  if (!sacola || sacola.itens.length === 0) {
    redirect("/sacola?erro=vazia");
  }

  const possuiIndisponivel = sacola.itens.some((item) => !item.produto?.ativo);
  if (possuiIndisponivel) {
    redirect("/sacola?erro=indisponivel");
  }

  const total = sacola.itens.reduce(
    (acc, item) => acc + Number(item.produto.preco) * item.quantidade,
    0
  );

  let pedidoId;
  try {
    const pedido = await prisma.$transaction(async (tx) => {
      const criado = await tx.pedido.create({
        data: {
          clienteId: cliente.id,
          total: total.toFixed(2),
          status: "RECEBIDO",
          itens: {
            create: sacola.itens.map((item) => ({
              produtoId: item.produtoId,
              quantidade: item.quantidade,
              precoUnitario: Number(item.produto.preco).toFixed(2),
            })),
          },
        },
      });

      await tx.sacola.update({
        where: { id: sacola.id },
        data: { status: "FINALIZADA" },
      });

      await tx.itemSacola.deleteMany({ where: { sacolaId: sacola.id } });

      return criado;
    });
    pedidoId = pedido.id;
  } catch {
    redirect("/sacola?erro=acao");
  }

  revalidatePath("/sacola");
  revalidatePath("/pedidos");
  revalidatePath("/admin/pedidos");
  redirect(`/pedidos?ok=criado&pedido=${pedidoId}`);
}
