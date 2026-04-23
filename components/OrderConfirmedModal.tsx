'use client'

import { useRouter } from 'next/navigation'
import { CheckCircle2, X } from 'lucide-react'
import { useStore } from '@/lib/store'
import { getDisplayPrice, formatCurrency, getLandedPrice } from '@/lib/pricing'
import { paymentMethods } from '@/lib/fixtures'

type Props = {
  onClose: () => void
}

export default function OrderConfirmedModal({ onClose }: Props) {
  const router = useRouter()
  const { cart, country, h4, selectedPayment, clearCart } = useStore()

  const method = paymentMethods.find((m) => m.id === selectedPayment)
  const totalUSD = cart.reduce((s, item) => s + item.priceUSD * item.qty, 0)
  const totalLocal = cart.reduce((s, item) => s + getLandedPrice(item.priceUSD * item.qty, country), 0)

  function handleBackToShop() {
    clearCart()
    onClose()
    router.push('/')
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 size={28} className="text-sage-dark" />
              <div>
                <h2 className="font-serif text-xl text-ink font-semibold">Order confirmed · demo only</h2>
                <p className="text-sm text-muted">This prototype doesn&rsquo;t process real payments.</p>
              </div>
            </div>
            <button onClick={onClose} className="p-1 text-muted hover:text-charcoal">
              <X size={18} />
            </button>
          </div>

          <div className="border border-sand rounded-xl p-4 space-y-2 mb-4 bg-cream/40">
            <p className="text-xs text-muted uppercase tracking-wide font-mono">Order summary</p>
            {cart.map((item) => {
              const { headline } = getDisplayPrice(item.priceUSD * item.qty, country, h4)
              return (
                <div key={item.productId} className="flex justify-between text-sm">
                  <span className="text-charcoal">{item.title} ×{item.qty}</span>
                  <span className="text-ink">{headline}</span>
                </div>
              )
            })}
            <div className="border-t border-sand pt-2 flex justify-between font-semibold text-ink">
              <span>Total (landed)</span>
              <span>{formatCurrency(totalLocal, country.locale, country.currency)}</span>
            </div>
          </div>

          <div className="flex justify-between text-sm text-muted mb-1">
            <span>Payment method</span>
            <span>{method?.name ?? '—'}</span>
          </div>
          <div className="flex justify-between text-sm text-muted mb-6">
            <span>Country</span>
            <span>{country.flag} {country.name}</span>
          </div>

          <button
            onClick={handleBackToShop}
            className="w-full py-3 bg-terracotta hover:bg-terracotta-dark text-white font-medium rounded-xl transition-colors"
          >
            Back to shop
          </button>
        </div>
      </div>
    </div>
  )
}
