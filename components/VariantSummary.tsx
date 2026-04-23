'use client'

import { useState } from 'react'
import { FlaskConical, ChevronUp, ChevronDown } from 'lucide-react'
import { useStore } from '@/lib/store'

const h4Captions: Record<string, string> = {
  A: 'Control: USD only, no duty info',
  B: 'Local currency, landed cost rolled in',
  C: 'Local currency + expandable duty breakdown',
}

const h8pdpCaptions: Record<string, string> = {
  A: 'Control: no cross-sell',
  B: 'Rules-based: co-purchase pairs',
  C: 'Curated bundle with editorial caption',
}

const h8cartCaptions: Record<string, string> = {
  A: 'Control: no bundle module',
  B: 'Algorithmic: 2 cross-sells, diversity nudge',
  C: 'Curated bundle with maker micro-story',
}

export default function VariantSummary() {
  const [expanded, setExpanded] = useState(false)
  const { h4, h8pdp, h8cart, country } = useStore()

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center gap-2 bg-ink text-white text-xs font-mono px-3 py-2 rounded-full shadow-lg hover:bg-charcoal transition-colors"
      >
        <FlaskConical size={12} />
        H4:{h4} · H8 PDP:{h8pdp} · H8 Cart:{h8cart} · {country.code}
        {expanded ? <ChevronDown size={12} /> : <ChevronUp size={12} />}
      </button>

      {expanded && (
        <div className="absolute bottom-10 right-0 w-72 bg-ink text-white rounded-xl shadow-xl p-4 font-mono text-xs space-y-3">
          <p className="text-muted uppercase tracking-wide text-[10px]">Active variants</p>
          <div>
            <p className="text-sage mb-0.5">H4 · Price display</p>
            <p className="text-white/80">{h4}: {h4Captions[h4]}</p>
          </div>
          <div>
            <p className="text-sage mb-0.5">H8 · Cross-sell (PDP)</p>
            <p className="text-white/80">{h8pdp}: {h8pdpCaptions[h8pdp]}</p>
          </div>
          <div>
            <p className="text-sage mb-0.5">H8 · Bundles (Cart)</p>
            <p className="text-white/80">{h8cart}: {h8cartCaptions[h8cart]}</p>
          </div>
          <div className="border-t border-white/10 pt-2">
            <p className="text-sage mb-0.5">Country</p>
            <p className="text-white/80">{country.flag} {country.name} ({country.currency})</p>
          </div>
        </div>
      )}
    </div>
  )
}
