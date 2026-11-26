/**
 * Pure configuration check — no Stripe imports here on purpose.
 *
 * Keeping this module free of the Stripe SDK lets the checkout decide whether to
 * load any Stripe code at all: with no key, `js.stripe.com` is never requested.
 * The key is validated against Stripe's publishable prefixes so an empty string
 * or a placeholder never activates the real payment path by accident.
 */
const raw = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;

export const stripePublishableKey =
  typeof raw === "string" && /^pk_(test|live)_/.test(raw.trim()) ? raw.trim() : null;

export const stripeConfigured = stripePublishableKey !== null;
