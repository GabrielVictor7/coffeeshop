export function formatPrice(value) {
  const number = typeof value === "number" ? value : Number(value);
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(
    Number.isFinite(number) ? number : 0
  );
}
