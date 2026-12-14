"use client";

import { useFormState, useFormStatus } from "react-dom";

function SubmitButton({ label }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center rounded-md bg-coffee-700 px-4 py-2 text-sm font-medium text-white hover:bg-coffee-800 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? "Salvando..." : label}
    </button>
  );
}

export function ProdutoForm({ action, initialData, submitLabel = "Salvar produto" }) {
  const [state, formAction] = useFormState(action, { ok: true, errors: {} });
  const errors = state?.errors || {};

  return (
    <form action={formAction} className="space-y-4 rounded-lg border border-coffee-200 bg-white p-6">
      {state?.message && (
        <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {state.message}
        </p>
      )}

      <div>
        <label htmlFor="nome" className="mb-1 block text-sm font-medium text-coffee-800">Nome *</label>
        <input
          id="nome"
          name="nome"
          required
          defaultValue={initialData?.nome ?? ""}
          className="w-full rounded-md border border-coffee-300 px-3 py-2 text-sm outline-none focus:border-coffee-500"
        />
        {errors.nome && <p className="mt-1 text-xs text-red-600">{errors.nome[0]}</p>}
      </div>

      <div>
        <label htmlFor="descricao" className="mb-1 block text-sm font-medium text-coffee-800">Descrição</label>
        <textarea
          id="descricao"
          name="descricao"
          rows={3}
          defaultValue={initialData?.descricao ?? ""}
          className="w-full rounded-md border border-coffee-300 px-3 py-2 text-sm outline-none focus:border-coffee-500"
        />
        {errors.descricao && <p className="mt-1 text-xs text-red-600">{errors.descricao[0]}</p>}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="preco" className="mb-1 block text-sm font-medium text-coffee-800">Preço (R$) *</label>
          <input
            id="preco"
            name="preco"
            type="number"
            step="0.01"
            min="0"
            required
            defaultValue={initialData?.preco != null ? String(initialData.preco) : ""}
            className="w-full rounded-md border border-coffee-300 px-3 py-2 text-sm outline-none focus:border-coffee-500"
          />
          {errors.preco && <p className="mt-1 text-xs text-red-600">{errors.preco[0]}</p>}
        </div>
        <div>
          <label htmlFor="categoria" className="mb-1 block text-sm font-medium text-coffee-800">Categoria *</label>
          <input
            id="categoria"
            name="categoria"
            required
            defaultValue={initialData?.categoria ?? ""}
            className="w-full rounded-md border border-coffee-300 px-3 py-2 text-sm outline-none focus:border-coffee-500"
          />
          {errors.categoria && <p className="mt-1 text-xs text-red-600">{errors.categoria[0]}</p>}
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm text-coffee-800">
        <input
          type="checkbox"
          name="ativo"
          defaultChecked={initialData?.ativo ?? true}
          className="h-4 w-4 rounded border-coffee-300"
        />
        Produto ativo (visível no cardápio)
      </label>

      <div className="flex items-center gap-3 pt-2">
        <SubmitButton label={submitLabel} />
      </div>
    </form>
  );
}
