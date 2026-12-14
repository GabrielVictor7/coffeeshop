"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { produtoSchema } from "@/lib/validations";

function parseProdutoForm(formData) {
  const raw = {
    nome: formData.get("nome"),
    descricao: formData.get("descricao") || "",
    preco: formData.get("preco"),
    categoria: formData.get("categoria"),
    ativo: formData.get("ativo") === "on" || formData.get("ativo") === "true",
  };
  const parsed = produtoSchema.safeParse(raw);
  if (!parsed.success) {
    const errors = parsed.error.flatten().fieldErrors;
    return { ok: false, errors, data: raw };
  }
  return {
    ok: true,
    data: {
      ...parsed.data,
      descricao: parsed.data.descricao ? parsed.data.descricao : null,
      preco: parsed.data.preco.toFixed(2),
    },
  };
}

export async function criarProduto(_prevState, formData) {
  const parsed = parseProdutoForm(formData);
  if (!parsed.ok) {
    return { ok: false, message: "Revise os campos do produto.", errors: parsed.errors };
  }

  try {
    await prisma.produto.create({ data: parsed.data });
  } catch {
    return { ok: false, message: "Não foi possível criar o produto." };
  }

  revalidatePath("/admin/produtos");
  revalidatePath("/");
  redirect("/admin/produtos?ok=criado");
}

export async function atualizarProduto(id, _prevState, formData) {
  const parsed = parseProdutoForm(formData);
  if (!parsed.ok) {
    return { ok: false, message: "Revise os campos do produto.", errors: parsed.errors };
  }

  try {
    await prisma.produto.update({ where: { id }, data: parsed.data });
  } catch {
    return { ok: false, message: "Não foi possível atualizar o produto." };
  }

  revalidatePath("/admin/produtos");
  revalidatePath(`/admin/produtos/${id}`);
  revalidatePath("/");
  revalidatePath(`/produtos/${id}`);
  redirect("/admin/produtos?ok=atualizado");
}

export async function excluirOuDesativarProduto(formData) {
  const id = String(formData.get("id") || "");
  if (!id) redirect("/admin/produtos?erro=acao");

  let ok = false;
  try {
    const [pedidos, sacolas] = await Promise.all([
      prisma.itemPedido.count({ where: { produtoId: id } }),
      prisma.itemSacola.count({ where: { produtoId: id } }),
    ]);

    if (pedidos > 0 || sacolas > 0) {
      await prisma.produto.update({ where: { id }, data: { ativo: false } });
    } else {
      await prisma.produto.delete({ where: { id } });
    }
    ok = true;
  } catch {
    ok = false;
  }

  if (!ok) redirect("/admin/produtos?erro=acao");

  revalidatePath("/admin/produtos");
  revalidatePath("/");
  revalidatePath(`/produtos/${id}`);
  redirect("/admin/produtos?ok=removido");
}

export async function alternarAtivoProduto(formData) {
  const id = String(formData.get("id") || "");
  if (!id) redirect("/admin/produtos?erro=acao");

  let ok = false;
  let encontrado = true;
  try {
    const atual = await prisma.produto.findUnique({ where: { id }, select: { ativo: true } });
    if (!atual) {
      encontrado = false;
    } else {
      await prisma.produto.update({ where: { id }, data: { ativo: !atual.ativo } });
      ok = true;
    }
  } catch {
    ok = false;
  }

  if (!encontrado) redirect("/admin/produtos?erro=nao-encontrado");
  if (!ok) redirect("/admin/produtos?erro=acao");

  revalidatePath("/admin/produtos");
  revalidatePath(`/admin/produtos/${id}`);
  revalidatePath("/");
  revalidatePath(`/produtos/${id}`);
  redirect("/admin/produtos?ok=status");
}
