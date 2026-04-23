'use client'

import { useStore } from '@/lib/store'
import { paymentMethods, idealBanks } from '@/lib/fixtures'
import { CheckCircle2 } from 'lucide-react'

export default function PaymentMethods() {
  const { country, selectedPayment, setSelectedPayment, selectedBank, setSelectedBank } = useStore()

  const visible = paymentMethods.filter(
    (m) => m.countries === 'all' || m.countries.includes(country.code)
  )

  return (
    <div className="space-y-2">
      {visible.map((method) => {
        const isSelected = selectedPayment === method.id
        return (
          <div key={method.id}>
            <button
              onClick={() => {
                setSelectedPayment(isSelected ? null : method.id)
                if (method.id !== 'ideal') setSelectedBank(null)
              }}
              className={`w-full flex items-center gap-4 p-4 rounded-xl border text-left transition-colors ${
                isSelected
                  ? 'border-terracotta bg-terracotta/5'
                  : 'border-sand bg-white hover:border-sage'
              }`}
            >
              <div className="w-10 h-10 rounded-lg bg-sand/60 flex items-center justify-center text-lg font-bold shrink-0">
                {method.logo}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-ink">{method.name}</p>
                <p className="text-xs text-muted">{method.description}</p>
              </div>
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                isSelected ? 'border-terracotta' : 'border-sand'
              }`}>
                {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-terracotta" />}
              </div>
            </button>

            {/* iDEAL bank picker */}
            {method.id === 'ideal' && isSelected && (
              <div className="mt-1 ml-4 border border-sand rounded-xl overflow-hidden bg-white">
                {idealBanks.map((bank) => (
                  <button
                    key={bank}
                    onClick={() => setSelectedBank(bank)}
                    className={`w-full flex items-center justify-between px-4 py-3 text-sm border-b border-sand last:border-0 hover:bg-cream transition-colors ${
                      selectedBank === bank ? 'text-terracotta font-medium' : 'text-charcoal'
                    }`}
                  >
                    {bank}
                    {selectedBank === bank && <CheckCircle2 size={15} className="text-terracotta" />}
                  </button>
                ))}
              </div>
            )}

            {/* PayNow QR */}
            {method.id === 'paynow' && isSelected && (
              <div className="mt-1 ml-4 p-4 border border-sand rounded-xl bg-white flex flex-col items-center gap-2">
                <div className="w-32 h-32 bg-sand/60 rounded-lg flex items-center justify-center">
                  <svg viewBox="0 0 100 100" className="w-28 h-28" fill="none">
                    {/* Mock QR pattern */}
                    {[0,1,2,3,4,5,6].map((row) =>
                      [0,1,2,3,4,5,6].map((col) => {
                        const isCorner = (row < 2 && col < 2) || (row < 2 && col > 4) || (row > 4 && col < 2)
                        const val = ((row * 7 + col) * 13 + 5) % 3
                        return (
                          <rect
                            key={`${row}-${col}`}
                            x={col * 14 + 1}
                            y={row * 14 + 1}
                            width={12}
                            height={12}
                            fill={isCorner || val === 0 ? '#1C1C1C' : '#FAF6EE'}
                            rx={1}
                          />
                        )
                      })
                    )}
                  </svg>
                </div>
                <p className="text-xs text-muted">Scan with your bank app</p>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
