"use client";

import { useFormState, useFormStatus } from "react-dom";

function SubmitButton({ label }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? "Salvando..." : label}
    </button>
  );
}

export function ClienteForm({ action, initialData, submitLabel = "Salvar cliente" }) {
  const [state, formAction] = useFormState(action, { ok: true, errors: {} });
  const errors = state?.errors || {};

  return (
    <form action={formAction} className="surface-card space-y-5 p-6 sm:p-8">
      {state?.message && (
        <p className="rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.message}
        </p>
      )}

      <div>
        <label htmlFor="nome" className="mb-2 block text-sm font-medium text-coffee-800">Nome *</label>
        <input
          id="nome"
          name="nome"
          required
          autoComplete="name"
          defaultValue={initialData?.nome ?? ""}
          className="input-field"
        />
        {errors.nome && <p className="mt-2 text-xs text-red-600">{errors.nome[0]}</p>}
      </div>

      <div>
        <label htmlFor="telefone" className="mb-2 block text-sm font-medium text-coffee-800">Telefone *</label>
        <input
          id="telefone"
          name="telefone"
          required
          autoComplete="tel"
          placeholder="(11) 99999-9999"
          defaultValue={initialData?.telefone ?? ""}
          className="input-field"
        />
        {errors.telefone && <p className="mt-2 text-xs text-red-600">{errors.telefone[0]}</p>}
      </div>

      <div className="pt-2">
        <SubmitButton label={submitLabel} />
      </div>
    </form>
  );
}
