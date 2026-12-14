import { z } from "zod";

export const clienteSchema = z.object({
  nome: z.string().trim().min(1, "Nome é obrigatório.").max(100, "Nome muito longo."),
  telefone: z
    .string()
    .trim()
    .min(8, "Telefone é obrigatório.")
    .max(20, "Telefone inválido.")
    .regex(/^[0-9()\-\s+]+$/, "Telefone inválido."),
});

export const produtoSchema = z.object({
  nome: z.string().trim().min(1, "Nome é obrigatório.").max(100, "Nome muito longo."),
  descricao: z.string().trim().max(500, "Descrição muito longa.").optional().or(z.literal("")),
  preco: z.coerce.number({ invalid_type_error: "Preço inválido." }).min(0, "Preço não pode ser negativo."),
  categoria: z.string().trim().min(1, "Categoria é obrigatória.").max(60, "Categoria muito longa."),
  ativo: z.coerce.boolean().optional().default(true),
});

export const quantidadeSchema = z.coerce.number().int("Quantidade inválida.").positive("Quantidade deve ser maior que zero.");
