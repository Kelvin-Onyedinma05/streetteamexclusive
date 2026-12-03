export function money(value: number, forceCents = false): string {
  const hasCents = Math.round(value * 100) % 100 !== 0;
  const showCents = hasCents || forceCents;

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: showCents ? 2 : 0,
    maximumFractionDigits: showCents ? 2 : 0,
  }).format(value);
}

export function roundMoney(value: number): number {
  return Math.round(value * 100) / 100;
}
