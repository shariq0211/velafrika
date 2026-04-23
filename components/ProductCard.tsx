'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useStore } from '@/lib/store'
import { getDisplayPrice } from '@/lib/pricing'
import type { Product } from '@/lib/fixtures'

type Props = {
  product: Product
}

export default function ProductCard({ product }: Props) {
  const { h4, country } = useStore()
  const { headline } = getDisplayPrice(product.priceUSD, country, h4)

  return (
    <Link href={`/products/${product.id}`} className="group block">
      <div className="border border-sand rounded-xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow">
        <div className="relative aspect-square overflow-hidden bg-sand/40">
          <Image
            src={product.images[0]}
            alt={product.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        </div>
        <div className="p-4">
          <div className="flex items-center gap-1 mb-1">
            <span className="text-xs text-muted">{product.makerCountry}</span>
            <span className="text-xs text-sand">·</span>
            <span className="text-xs text-muted">{product.category}</span>
          </div>
          <h3 className="font-serif text-ink text-base leading-snug mb-1 group-hover:text-terracotta transition-colors">
            {product.title}
          </h3>
          <p className="text-xs text-muted mb-2">{product.maker}</p>
          <p className="font-serif text-charcoal font-medium">{headline}</p>
        </div>
      </div>
    </Link>
  )
}
