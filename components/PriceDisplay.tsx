'use client'

import { useStore } from '@/lib/store'
import { getDisplayPrice, computeBreakdown, formatCurrency } from '@/lib/pricing'
import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

type Props = {
  priceUSD: number
  size?: 'sm' | 'lg'
}

export default function PriceDisplay({ priceUSD, size = 'lg' }: Props) {
  const { h4, country } = useStore()
  const [expanded, setExpanded] = useState(false)
  const { headline, tagline } = getDisplayPrice(priceUSD, country, h4)

  const headlineClass = size === 'lg'
    ? 'text-3xl font-serif text-ink font-semibold'
    : 'text-xl font-serif text-ink font-semibold'

  if (h4 === 'C') {
    const bd = computeBreakdown(priceUSD, country)
    return (
      <div>
        <div className={headlineClass}>{headline}</div>
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1 text-sm text-terracotta mt-1 hover:underline"
        >
          See what you pay
          {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
        {expanded && (
          <div className="mt-2 border border-sand rounded-lg p-3 text-sm space-y-1 bg-white">
            <div className="flex justify-between text-charcoal">
              <span>Product</span>
              <span>{formatCurrency(bd.productLocal, country.locale, country.currency)}</span>
            </div>
            <div className="flex justify-between text-charcoal">
              <span>Shipping</span>
              <span>{formatCurrency(bd.shipping, country.locale, country.currency)}</span>
            </div>
            {bd.importDuty > 0 && (
              <div className="flex justify-between text-charcoal">
                <span>Import duty</span>
                <span>{formatCurrency(bd.importDuty, country.locale, country.currency)}</span>
              </div>
            )}
            {bd.vat > 0 && (
              <div className="flex justify-between text-charcoal">
                <span>VAT / GST</span>
                <span>{formatCurrency(bd.vat, country.locale, country.currency)}</span>
              </div>
            )}
            <div className="flex justify-between font-semibold text-ink border-t border-sand pt-1 mt-1">
              <span>Total</span>
              <span>{formatCurrency(bd.total, country.locale, country.currency)}</span>
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div>
      <div className={headlineClass}>{headline}</div>
      {tagline && <p className="text-sm text-muted mt-1">{tagline}</p>}
    </div>
  )
}
