'use client'

import { FlaskConical } from 'lucide-react'

type Variant = 'A' | 'B' | 'C'

type Props = {
  label: string
  current: Variant
  onChange: (v: Variant) => void
  captions: Record<Variant, string>
}

export default function VariantToggle({ label, current, onChange, captions }: Props) {
  return (
    <div className="border border-dashed border-sage rounded-lg p-3 bg-cream/60">
      <div className="flex items-center gap-2 mb-2">
        <FlaskConical size={14} className="text-muted" />
        <span className="text-xs font-mono text-muted uppercase tracking-wide">{label}</span>
      </div>
      <div className="flex gap-1 mb-2">
        {(['A', 'B', 'C'] as Variant[]).map((v) => (
          <button
            key={v}
            onClick={() => onChange(v)}
            className={`px-3 py-1 text-xs font-mono rounded transition-colors ${
              current === v
                ? 'bg-terracotta text-white'
                : 'bg-sand text-charcoal hover:bg-sage/40'
            }`}
          >
            {v}
          </button>
        ))}
      </div>
      <p className="text-[11px] text-muted font-mono leading-snug">{captions[current]}</p>
    </div>
  )
}
