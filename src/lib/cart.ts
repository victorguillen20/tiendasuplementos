"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { getProduct } from "./products";
import { shippingFor } from "./format";
import type { CartLine, Product } from "./types";

type CartState = {
  lines: CartLine[];
  isOpen: boolean;
  hydrated: boolean;
  add: (slug: string, qty?: number) => void;
  remove: (slug: string) => void;
  setQty: (slug: string, qty: number) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      isOpen: false,
      hydrated: false,
      add: (slug, qty = 1) =>
        set((state) => {
          const existing = state.lines.find((line) => line.slug === slug);
          const lines = existing
            ? state.lines.map((line) =>
                line.slug === slug ? { ...line, qty: line.qty + qty } : line,
              )
            : [...state.lines, { slug, qty }];
          return { lines, isOpen: true };
        }),
      remove: (slug) =>
        set((state) => ({ lines: state.lines.filter((line) => line.slug !== slug) })),
      setQty: (slug, qty) =>
        set((state) => ({
          lines:
            qty <= 0
              ? state.lines.filter((line) => line.slug !== slug)
              : state.lines.map((line) => (line.slug === slug ? { ...line, qty } : line)),
        })),
      clear: () => set({ lines: [], isOpen: false }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
    }),
    {
      name: "nucleo-cart",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ lines: state.lines }),
      onRehydrateStorage: () => (state) => {
        if (state) state.hydrated = true;
      },
    },
  ),
);

export type DetailedLine = { product: Product; qty: number; lineTotal: number };

export function detailLines(lines: CartLine[]): DetailedLine[] {
  return lines.flatMap((line) => {
    const product = getProduct(line.slug);
    if (!product) return [];
    return [{ product, qty: line.qty, lineTotal: product.price * line.qty }];
  });
}

export type CartTotals = {
  items: number;
  subtotal: number;
  shipping: number;
  total: number;
};

export function totalsFor(lines: CartLine[]): CartTotals {
  const subtotal = detailLines(lines).reduce((sum, line) => sum + line.lineTotal, 0);
  const shipping = shippingFor(subtotal);
  return { items: lines.reduce((sum, line) => sum + line.qty, 0), subtotal, shipping, total: subtotal + shipping };
}
