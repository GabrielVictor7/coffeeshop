"use client";

import { useFormStatus } from "react-dom";

export function ActionSubmitButton({ children, pendingText = "Aguarde...", className = "", ...props }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={className} {...props}>
      {pending ? pendingText : children}
    </button>
  );
}
