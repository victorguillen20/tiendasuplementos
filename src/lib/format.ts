const cop = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0,
});

/** Formats a COP amount without the trailing ",00" that es-CO adds. */
export function money(value: number): string {
  return cop.format(value).replace(/\u00a0/g, " ");
}

export function moneyPlain(value: number): string {
  return "$" + value.toLocaleString("es-CO");
}

export const FREE_SHIPPING_FROM = 150_000;
export const SHIPPING_COST = 12_900;

export function shippingFor(subtotal: number): number {
  if (subtotal <= 0) return 0;
  return subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_COST;
}
