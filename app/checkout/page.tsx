'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import Header from '@/components/Header'
import PaymentMethods from '@/components/PaymentMethods'
import OrderConfirmedModal from '@/components/OrderConfirmedModal'
import VariantSummary from '@/components/VariantSummary'
import { useStore } from '@/lib/store'
import { getLandedPrice, formatCurrency } from '@/lib/pricing'

export default function CheckoutPage() {
  const [showModal, setShowModal] = useState(false)
  const { cart, country, selectedPayment } = useStore()

  const totalUSD = cart.reduce((s, item) => s + item.priceUSD * item.qty, 0)
  const totalLocal = cart.reduce((s, item) => s + getLandedPrice(item.priceUSD * item.qty, country), 0)

  if (cart.length === 0) {
    return (
      <div className="flex flex-col min-h-screen bg-cream">
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center gap-4">
          <p className="font-serif text-xl text-ink">Nothing to check out</p>
          <Link href="/" className="text-terracotta hover:underline text-sm">Back to shop</Link>
        </main>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen bg-cream">
      <Header />
      <main className="flex-1 max-w-3xl mx-auto w-full px-4 sm:px-6 py-8">
        <Link
          href="/cart"
          className="flex items-center gap-1.5 text-sm text-muted hover:text-charcoal mb-6 transition-colors"
        >
          <ArrowLeft size={15} /> Back to cart
        </Link>

        <h1 className="font-serif text-3xl text-ink mb-2">Choose how to pay</h1>
        <p className="text-sm text-muted mb-6">{country.flag} {country.name}</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="sm:col-span-2">
            <PaymentMethods />
          </div>

          <div>
            <div className="bg-white border border-sand rounded-xl p-4 sticky top-20">
              <h2 className="font-serif text-base text-ink mb-3">Order total</h2>
              {cart.map((item) => (
                <div key={item.productId} className="flex justify-between text-sm mb-1.5">
                  <span className="text-muted truncate pr-1">{item.title} ×{item.qty}</span>
                </div>
              ))}
              <div className="border-t border-sand my-3" />
              <div className="flex justify-between font-semibold text-ink mb-1">
                <span>Total (landed)</span>
                <span>{formatCurrency(totalLocal, country.locale, country.currency)}</span>
              </div>
              <p className="text-xs text-muted mb-4">All duties & taxes included</p>

              <button
                disabled={!selectedPayment}
                onClick={() => setShowModal(true)}
                className="w-full py-3 bg-terracotta hover:bg-terracotta-dark disabled:bg-sand disabled:text-muted disabled:cursor-not-allowed text-white font-medium rounded-xl transition-colors text-sm"
              >
                Complete order (demo)
              </button>
              {!selectedPayment && (
                <p className="text-xs text-muted text-center mt-2">Select a payment method above</p>
              )}
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-sand py-4 text-center text-sm text-muted">
        Demo prototype · Built for Thoughtworks case study · Wakanda team × Vel&rsquo;Afrika
      </footer>

      <VariantSummary />

      {showModal && <OrderConfirmedModal onClose={() => setShowModal(false)} />}
    </div>
  )
}
