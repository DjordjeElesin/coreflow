export const formatCurrency = (value: number) =>
  value.toLocaleString("de-DE", { style: "currency", currency: "EUR" });
