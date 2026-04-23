'use client'

import { create } from 'zustand'
import { countries } from './fixtures'
import type { Country } from './fixtures'
import type { H4Variant } from './pricing'

export type H8Variant = 'A' | 'B' | 'C'

export type CartItem = {
  productId: string
  qty: number
  priceUSD: number
  title: string
  maker: string
  makerCountry: string
  image: string
}

type Store = {
  // Country
  country: Country
  setCountry: (code: string) => void

  // Variants
  h4: H4Variant
  h8pdp: H8Variant
  h8cart: H8Variant
  setH4: (v: H4Variant) => void
  setH8pdp: (v: H8Variant) => void
  setH8cart: (v: H8Variant) => void

  // Cart
  cart: CartItem[]
  addToCart: (item: Omit<CartItem, 'qty'> & { qty?: number }) => void
  removeFromCart: (productId: string) => void
  updateQty: (productId: string, qty: number) => void
  clearCart: () => void

  // Selected payment method
  selectedPayment: string | null
  setSelectedPayment: (id: string | null) => void

  // Selected iDEAL bank
  selectedBank: string | null
  setSelectedBank: (bank: string | null) => void
}

export const useStore = create<Store>((set) => ({
  country: countries[0],
  setCountry: (code) => set({ country: countries.find((c) => c.code === code) ?? countries[0] }),

  h4: 'A',
  h8pdp: 'A',
  h8cart: 'A',
  setH4: (v) => set({ h4: v }),
  setH8pdp: (v) => set({ h8pdp: v }),
  setH8cart: (v) => set({ h8cart: v }),

  cart: [],
  addToCart: (item) =>
    set((state) => {
      const existing = state.cart.find((c) => c.productId === item.productId)
      if (existing) {
        return {
          cart: state.cart.map((c) =>
            c.productId === item.productId ? { ...c, qty: c.qty + (item.qty ?? 1) } : c
          ),
        }
      }
      return { cart: [...state.cart, { ...item, qty: item.qty ?? 1 }] }
    }),
  removeFromCart: (productId) =>
    set((state) => ({ cart: state.cart.filter((c) => c.productId !== productId) })),
  updateQty: (productId, qty) =>
    set((state) => ({
      cart: qty <= 0
        ? state.cart.filter((c) => c.productId !== productId)
        : state.cart.map((c) => (c.productId === productId ? { ...c, qty } : c)),
    })),
  clearCart: () => set({ cart: [] }),

  selectedPayment: null,
  setSelectedPayment: (id) => set({ selectedPayment: id }),

  selectedBank: null,
  setSelectedBank: (bank) => set({ selectedBank: bank }),
}))
