'use client'

import { CheckCircle } from 'lucide-react'

const THRESHOLD_USD = 150

type Props = {
  totalUSD: number
}

export default function FreeShippingBar({ totalUSD }: Props) {
  const pct = Math.min((totalUSD / THRESHOLD_USD) * 100, 100)
  const remaining = Math.max(THRESHOLD_USD - totalUSD, 0)
  const unlocked = totalUSD >= THRESHOLD_USD

  return (
    <div className="rounded-xl border border-sand bg-white p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-charcoal font-medium">Free international shipping on orders over $150</span>
        {unlocked && <CheckCircle size={16} className="text-sage-dark shrink-0" />}
      </div>
      <div className="h-2 rounded-full bg-sand overflow-hidden mb-2">
        <div
          className={`h-full rounded-full transition-all duration-500 ${unlocked ? 'bg-sage-dark' : 'bg-terracotta'}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      {unlocked ? (
        <p className="text-sm text-sage-dark font-medium flex items-center gap-1">
          <CheckCircle size={13} /> Free shipping unlocked
        </p>
      ) : (
        <p className="text-sm text-muted">
          ${remaining.toFixed(0)} away from free shipping
        </p>
      )}
    </div>
  )
}
