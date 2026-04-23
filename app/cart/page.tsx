'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Trash2, Minus, Plus } from 'lucide-react'
import Header from '@/components/Header'
import PriceDisplay from '@/components/PriceDisplay'
import FreeShippingBar from '@/components/FreeShippingBar'
import CartBundles from '@/components/CartBundles'
import VariantToggle from '@/components/VariantToggle'
import VariantSummary from '@/components/VariantSummary'
import { useStore } from '@/lib/store'
import { getDisplayPrice, getLandedPrice, formatCurrency } from '@/lib/pricing'

const h4Captions = {
  A: 'A: control — USD only, duty calculated at checkout',
  B: 'B: local currency, landed cost rolled in',
  C: 'C: local currency + expandable duty breakdown',
}

const h8cartCaptions = {
  A: 'A: control — no bundle module',
  B: 'B: algorithmic cross-sells with diversity nudge',
  C: 'C: curated bundle with maker micro-story card',
}

export default function CartPage() {
  const { cart, removeFromCart, updateQty, h4, h8cart, setH4, setH8cart, country } = useStore()

  const totalUSD = cart.reduce((s, item) => s + item.priceUSD * item.qty, 0)
  const totalLocal = cart.reduce((s, item) => s + getLandedPrice(item.priceUSD * item.qty, country), 0)
  const { headline: totalHeadline } = getDisplayPrice(totalUSD, country, h4)

  if (cart.length === 0) {
    return (
      <div className="flex flex-col min-h-screen bg-cream">
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center gap-4 text-center px-4">
          <p className="font-serif text-2xl text-ink">Your cart is empty</p>
          <p className="text-muted">Find something beautiful to take home.</p>
          <Link
            href="/"
            className="px-6 py-3 bg-terracotta hover:bg-terracotta-dark text-white rounded-xl font-medium transition-colors"
          >
            Browse the shop
          </Link>
        </main>
        <footer className="border-t border-sand py-4 text-center text-sm text-muted">
          Demo prototype · Built for Thoughtworks case study · Wakanda team × Vel&rsquo;Afrika
        </footer>
        <VariantSummary />
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen bg-cream">
      <Header />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-8">
        <h1 className="font-serif text-3xl text-ink mb-6">Your cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Cart items */}
          <div className="lg:col-span-2 space-y-3">
            {cart.map((item) => (
              <div key={item.productId} className="flex gap-4 p-4 bg-white border border-sand rounded-xl">
                <Link href={`/products/${item.productId}`} className="shrink-0">
                  <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-sand/40">
                    <Image src={item.image} alt={item.title} fill className="object-cover" sizes="80px" />
                  </div>
                </Link>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-muted">{item.makerCountry} · {item.maker}</p>
                  <Link href={`/products/${item.productId}`}>
                    <p className="text-sm font-medium text-ink hover:text-terracotta leading-snug">{item.title}</p>
                  </Link>
                  <div className="mt-2">
                    <PriceDisplay priceUSD={item.priceUSD * item.qty} size="sm" />
                  </div>
                </div>
                <div className="flex flex-col items-end justify-between shrink-0">
                  <button
                    onClick={() => removeFromCart(item.productId)}
                    className="p-1 text-muted hover:text-terracotta transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                  <div className="flex items-center gap-2 border border-sand rounded-lg overflow-hidden">
                    <button
                      onClick={() => updateQty(item.productId, item.qty - 1)}
                      className="p-1.5 hover:bg-sand/60 transition-colors"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="text-sm w-5 text-center font-medium">{item.qty}</span>
                    <button
                      onClick={() => updateQty(item.productId, item.qty + 1)}
                      className="p-1.5 hover:bg-sand/60 transition-colors"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* Free shipping bar — fixed, no variants */}
            <FreeShippingBar totalUSD={totalUSD} />

            {/* H8 cart bundle section */}
            <div className="flex flex-col gap-4">
              <CartBundles />
              <VariantToggle
                label="H8 · Cart bundles"
                current={h8cart}
                onChange={setH8cart}
                captions={h8cartCaptions}
              />
            </div>
          </div>

          {/* Order summary */}
          <div className="space-y-4">
            <div className="bg-white border border-sand rounded-xl p-4 sticky top-20">
              <h2 className="font-serif text-lg text-ink mb-4">Order summary</h2>

              {cart.map((item) => {
                const { headline } = getDisplayPrice(item.priceUSD * item.qty, country, h4)
                return (
                  <div key={item.productId} className="flex justify-between text-sm mb-2">
                    <span className="text-charcoal truncate pr-2">{item.title} ×{item.qty}</span>
                    <span className="text-ink shrink-0">{headline}</span>
                  </div>
                )
              })}

              <div className="border-t border-sand my-3" />

              <div className="flex justify-between font-semibold text-ink mb-1">
                <span>Total</span>
                <span>{formatCurrency(totalLocal, country.locale, country.currency)}</span>
              </div>
              <p className="text-xs text-muted mb-4">Including all duties & taxes</p>

              {/* H4 variant toggle in summary */}
              <VariantToggle
                label="H4 · Price display"
                current={h4}
                onChange={setH4}
                captions={h4Captions}
              />

              <Link
                href="/checkout"
                className="mt-4 block w-full py-3 bg-terracotta hover:bg-terracotta-dark text-white font-medium rounded-xl transition-colors text-center"
              >
                Continue to checkout
              </Link>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-sand py-4 text-center text-sm text-muted">
        Demo prototype · Built for Thoughtworks case study · Wakanda team × Vel&rsquo;Afrika
      </footer>

      <VariantSummary />
    </div>
  )
}
