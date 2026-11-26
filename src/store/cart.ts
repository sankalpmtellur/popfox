"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, Product } from "@/types/product";

type CartState = {
  items: CartItem[];
  isOpen: boolean;
  add: (product: Product, quantity?: number) => void;
  changeQuantity: (slug: Product["slug"], amount: number) => void;
  remove: (slug: Product["slug"]) => void;
  setOpen: (open: boolean) => void;
  clear: () => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,
      add: (product, quantity = 1) =>
        set((state) => {
          const existing = state.items.find((item) => item.slug === product.slug);
          return {
            isOpen: true,
            items: existing
              ? state.items.map((item) => item.slug === product.slug ? { ...item, quantity: item.quantity + quantity } : item)
              : [...state.items, { ...product, quantity }],
          };
        }),
      changeQuantity: (slug, amount) =>
        set((state) => ({
          items: state.items.flatMap((item) => {
            if (item.slug !== slug) return [item];
            const quantity = item.quantity + amount;
            return quantity > 0 ? [{ ...item, quantity }] : [];
          }),
        })),
      remove: (slug) => set((state) => ({ items: state.items.filter((item) => item.slug !== slug) })),
      setOpen: (isOpen) => set({ isOpen }),
      clear: () => set({ items: [] }),
    }),
    { name: "popfox-crunch-bag", partialize: (state) => ({ items: state.items }) },
  ),
);
