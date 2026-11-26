"use client";

import { create } from "zustand";
import { detailLines, totalsFor } from "./cart";
import {
  detectBrand,
  last4,
  type AddressValues,
  type CustomerValues,
  type PaymentValues,
} from "./checkout-validation";
import type { CartLine, Order } from "./types";

export type CheckoutStep = 1 | 2 | 3;

export const emptyCustomer: CustomerValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
};

export const emptyAddress: AddressValues = {
  line1: "",
  line2: "",
  city: "",
  region: "",
  postalCode: "",
};

export const emptyPayment: PaymentValues = {
  holder: "",
  number: "",
  expiry: "",
  cvc: "",
};

/** No 0/O/1/I so a code read aloud or typed back is unambiguous. */
const ID_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function newOrderId(): string {
  let code = "";
  for (let index = 0; index < 6; index += 1) {
    code += ID_ALPHABET[Math.floor(Math.random() * ID_ALPHABET.length)];
  }
  return `NC-${code}`;
}

type CheckoutState = {
  step: CheckoutStep;
  customer: CustomerValues;
  address: AddressValues;
  payment: PaymentValues;
  /** Set once `placeOrder` runs; the confirmation route reads it. */
  order: Order | null;
  setStep: (step: CheckoutStep) => void;
  setCustomer: (patch: Partial<CustomerValues>) => void;
  setAddress: (patch: Partial<AddressValues>) => void;
  setPayment: (patch: Partial<PaymentValues>) => void;
  reset: () => void;
  placeOrder: (lines: CartLine[]) => Order;
};

/**
 * Checkout draft. Deliberately not persisted: customer and card fields must not
 * outlive the session in storage, and nothing here touches `window` or
 * `localStorage`, so the store renders safely on the server.
 */
export const useCheckout = create<CheckoutState>()((set, get) => ({
  step: 1,
  customer: { ...emptyCustomer },
  address: { ...emptyAddress },
  payment: { ...emptyPayment },
  order: null,

  setStep: (step) => set({ step }),
  setCustomer: (patch) => set((state) => ({ customer: { ...state.customer, ...patch } })),
  setAddress: (patch) => set((state) => ({ address: { ...state.address, ...patch } })),
  setPayment: (patch) => set((state) => ({ payment: { ...state.payment, ...patch } })),

  reset: () =>
    set({
      step: 1,
      customer: { ...emptyCustomer },
      address: { ...emptyAddress },
      payment: { ...emptyPayment },
      order: null,
    }),

  placeOrder: (lines) => {
    const { customer, address, payment } = get();
    const items = detailLines(lines);
    const totals = totalsFor(lines);

    const order: Order = {
      id: newOrderId(),
      createdAt: new Date().toISOString(),
      items: items.map(({ product, qty }) => ({
        slug: product.slug,
        name: product.name,
        qty,
        price: product.price,
      })),
      subtotal: totals.subtotal,
      shipping: totals.shipping,
      total: totals.total,
      customer: {
        firstName: customer.firstName.trim(),
        lastName: customer.lastName.trim(),
        email: customer.email.trim(),
        phone: customer.phone.trim(),
      },
      address: {
        line1: address.line1.trim(),
        line2: address.line2.trim(),
        city: address.city.trim(),
        region: address.region.trim(),
        postalCode: address.postalCode.trim(),
      },
      payment: { brand: detectBrand(payment.number), last4: last4(payment.number) },
    };

    set({ order });
    return order;
  },
}));
