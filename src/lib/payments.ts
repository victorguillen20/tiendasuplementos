import Stripe from "stripe";
import { getProduct } from "./products";
import { shippingFor } from "./format";
import type { CartLine } from "./types";

/** Stripe is optional: without keys the checkout falls back to simulation. */
export function stripeEnabled(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY);
}

let client: Stripe | null = null;

export function getStripe(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is not configured");
  if (!client) client = new Stripe(key);
  return client;
}

/**
 * Recomputes the amount from the catalogue instead of trusting the browser.
 * COP is a zero-decimal currency for Stripe, so the amount is the peso total.
 */
export function recomputeTotal(lines: CartLine[]): { amount: number; label: string[] } | null {
  const detailed = lines.flatMap((line) => {
    const product = getProduct(line.slug);
    if (!product) return [];
    return [{ product, qty: line.qty }];
  });
  if (detailed.length === 0) return null;

  const subtotal = detailed.reduce((sum, line) => sum + line.product.price * line.qty, 0);
  const amount = subtotal + shippingFor(subtotal);
  if (!Number.isFinite(amount) || amount <= 0) return null;

  const label = detailed.map((line) => `${line.qty} × ${line.product.name}`);
  return { amount: Math.round(amount), label };
}
