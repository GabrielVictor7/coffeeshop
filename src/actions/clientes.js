"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { clienteSchema } from "@/lib/validations";
import { setClienteSession, clearClienteSession } from "@/lib/session";

function parseClienteForm(formData) {
  const raw = {
    nome: formData.get("nome"),
    telefone: formData.get("telefone"),
  };
  const parsed = clienteSchema.safeParse(raw);
  if (!parsed.success) {
    return { ok: false, errors: parsed.error.flatten().fieldErrors, data: raw };
  }
  return { ok: true, data: parsed.data };
}

function isUniqueTelefoneError(error) {
  return error && typeof error === "object" && error.code === "P2002";
}

export async function criarCliente(_prevState, formData) {
  const parsed = parseClienteForm(formData);
  if (!parsed.ok) {
    return { ok: false, message: "Revise os campos do cliente.", errors: parsed.errors };
  }

  try {
    await prisma.cliente.create({ data: parsed.data });
  } catch (error) {
    if (isUniqueTelefoneError(error)) {
      return { ok: false, message: "Já existe um cliente com este telefone.", errors: { telefone: ["Telefone já cadastrado."] } };
    }
    return { ok: false, message: "Não foi possível criar o cliente." };
  }

  revalidatePath("/admin/clientes");
  redirect("/admin/clientes?ok=criado");
}

export async function atualizarCliente(id, _prevState, formData) {
  const parsed = parseClienteForm(formData);
  if (!parsed.ok) {
    return { ok: false, message: "Revise os campos do cliente.", errors: parsed.errors };
  }

  try {
    await prisma.cliente.update({ where: { id }, data: parsed.data });
  } catch (error) {
    if (isUniqueTelefoneError(error)) {
      return { ok: false, message: "Já existe um cliente com este telefone.", errors: { telefone: ["Telefone já cadastrado."] } };
    }
    return { ok: false, message: "Não foi possível atualizar o cliente." };
  }

  revalidatePath("/admin/clientes");
  revalidatePath(`/admin/clientes/${id}`);
  redirect("/admin/clientes?ok=atualizado");
}

export async function excluirCliente(formData) {
  const id = String(formData.get("id") || "");
  if (!id) redirect("/admin/clientes?erro=acao");

  const pedidos = await prisma.pedido.count({ where: { clienteId: id } });
  if (pedidos > 0) {
    redirect("/admin/clientes?erro=vinculo");
  }

  try {
    await prisma.cliente.delete({ where: { id } });
  } catch {
    redirect("/admin/clientes?erro=acao");
  }

  revalidatePath("/admin/clientes");
  redirect("/admin/clientes?ok=removido");
}

export async function identificarCliente(_prevState, formData) {
  const parsed = parseClienteForm(formData);
  if (!parsed.ok) {
    return { ok: false, message: "Informe nome e telefone válidos.", errors: parsed.errors };
  }

  const { nome, telefone } = parsed.data;
  const existente = await prisma.cliente.findUnique({ where: { telefone } });

  if (existente) {
    if (existente.nome !== nome) {
      // mantém cadastro existente; identifica pelo telefone
      setClienteSession(existente);
    } else {
      setClienteSession(existente);
    }
    redirect("/sacola");
  }

  let cliente;
  try {
    cliente = await prisma.cliente.create({ data: { nome, telefone } });
  } catch (error) {
    if (isUniqueTelefoneError(error)) {
      const c = await prisma.cliente.findUnique({ where: { telefone } });
      if (c) {
        setClienteSession(c);
        redirect("/sacola");
      }
    }
    return { ok: false, message: "Não foi possível identificar o cliente." };
  }

  setClienteSession(cliente);
  redirect("/sacola");
}

export async function sairCliente() {
  clearClienteSession();
  redirect("/");
}
