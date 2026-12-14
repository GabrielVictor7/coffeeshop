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

export function ClienteForm({ action, initialData, submitLabel = "Salvar cliente" }) {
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
        <label htmlFor="telefone" className="mb-1 block text-sm font-medium text-coffee-800">Telefone *</label>
        <input
          id="telefone"
          name="telefone"
          required
          placeholder="(11) 99999-9999"
          defaultValue={initialData?.telefone ?? ""}
          className="w-full rounded-md border border-coffee-300 px-3 py-2 text-sm outline-none focus:border-coffee-500"
        />
        {errors.telefone && <p className="mt-1 text-xs text-red-600">{errors.telefone[0]}</p>}
      </div>

      <div className="pt-2">
        <SubmitButton label={submitLabel} />
      </div>
    </form>
  );
}
