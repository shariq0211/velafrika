'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useStore } from '@/lib/store'
import { products, curatedBundles, type Product } from '@/lib/fixtures'
import { getDisplayPrice } from '@/lib/pricing'
import { ShoppingBag } from 'lucide-react'

type Props = {
  currentProduct: Product
}

function CrossSellCard({ product }: { product: Product }) {
  const { h4, country, addToCart } = useStore()
  const { headline } = getDisplayPrice(product.priceUSD, country, h4)

  return (
    <div className="flex gap-3 items-center p-3 border border-sand rounded-lg bg-white hover:border-sage transition-colors">
      <Link href={`/products/${product.id}`} className="shrink-0">
        <div className="relative w-14 h-14 rounded-md overflow-hidden bg-sand/40">
          <Image src={product.images[0]} alt={product.title} fill className="object-cover" sizes="56px" />
        </div>
      </Link>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-muted">{product.makerCountry} · {product.maker}</p>
        <Link href={`/products/${product.id}`}>
          <p className="text-sm text-ink font-medium leading-snug truncate hover:text-terracotta">{product.title}</p>
        </Link>
        <p className="text-sm font-serif text-charcoal">{headline}</p>
      </div>
      <button
        onClick={() => addToCart({
          productId: product.id,
          priceUSD: product.priceUSD,
          title: product.title,
          maker: product.maker,
          makerCountry: product.makerCountry,
          image: product.images[0],
        })}
        className="shrink-0 p-2 rounded-lg border border-sand hover:bg-terracotta hover:text-white hover:border-terracotta transition-colors text-charcoal"
      >
        <ShoppingBag size={14} />
      </button>
    </div>
  )
}

export default function CrossSell({ currentProduct }: Props) {
  const { h8pdp, country, addToCart } = useStore()
  const { h4 } = useStore()

  if (h8pdp === 'A') return null

  if (h8pdp === 'B') {
    const seen = new Set<string>()
    seen.add(currentProduct.maker)
    const candidates = currentProduct.coPurchaseIds
      .map((id) => products.find((p) => p.id === id))
      .filter((p): p is Product => {
        if (!p || seen.has(p.maker)) return false
        seen.add(p.maker)
        return true
      })
      .slice(0, 3)

    if (candidates.length === 0) return null

    return (
      <div>
        <h3 className="font-serif text-lg text-ink mb-3">Pairs well with</h3>
        <div className="space-y-2">
          {candidates.map((p) => <CrossSellCard key={p.id} product={p} />)}
        </div>
      </div>
    )
  }

  // Variant C — curated bundle
  const bundle = curatedBundles.find((b) => b.productIds.includes(currentProduct.id))
  if (!bundle) {
    // fallback to variant B behaviour
    const fallback = currentProduct.coPurchaseIds
      .map((id) => products.find((p) => p.id === id))
      .filter((p): p is Product => !!p)
      .slice(0, 2)
    if (fallback.length === 0) return null
    return (
      <div>
        <h3 className="font-serif text-lg text-ink mb-1">Complete the story</h3>
        <div className="space-y-2">
          {fallback.map((p) => <CrossSellCard key={p.id} product={p} />)}
        </div>
      </div>
    )
  }

  const bundleProducts = bundle.productIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => !!p)

  const bundleTotalUSD = bundleProducts.reduce((s, p) => s + p.priceUSD, 0)
  const discountedUSD = bundleTotalUSD * (1 - bundle.discountPct / 100)
  const { headline: bundlePrice } = getDisplayPrice(discountedUSD, country, h4)

  return (
    <div>
      <h3 className="font-serif text-lg text-ink mb-1">Complete the story</h3>
      <p className="text-sm text-muted mb-3 italic">{bundle.caption}</p>
      <div className="space-y-2 mb-3">
        {bundleProducts.map((p) => <CrossSellCard key={p.id} product={p} />)}
      </div>
      <button
        onClick={() => {
          bundleProducts.forEach((p) =>
            addToCart({
              productId: p.id,
              priceUSD: p.priceUSD,
              title: p.title,
              maker: p.maker,
              makerCountry: p.makerCountry,
              image: p.images[0],
            })
          )
        }}
        className="w-full py-2.5 bg-terracotta hover:bg-terracotta-dark text-white font-medium rounded-lg transition-colors text-sm flex items-center justify-center gap-2"
      >
        <ShoppingBag size={15} />
        Add bundle to cart — {bundlePrice}
        <span className="text-xs opacity-75">({bundle.discountPct}% off)</span>
      </button>
    </div>
  )
}
