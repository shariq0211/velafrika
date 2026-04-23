'use client'

import Image from 'next/image'
import { useStore } from '@/lib/store'
import { products, curatedBundles, makerStories, type Product } from '@/lib/fixtures'
import { getDisplayPrice } from '@/lib/pricing'
import { ShoppingBag } from 'lucide-react'

function AlgoCard({ product }: { product: Product }) {
  const { h4, country, addToCart } = useStore()
  const { headline } = getDisplayPrice(product.priceUSD, country, h4)

  return (
    <div className="flex gap-3 items-center p-3 border border-sand rounded-lg bg-white">
      <div className="relative w-12 h-12 rounded-md overflow-hidden bg-sand/40 shrink-0">
        <Image src={product.images[0]} alt={product.title} fill className="object-cover" sizes="48px" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-muted">{product.makerCountry} · {product.maker}</p>
        <p className="text-sm text-ink font-medium leading-snug">{product.title}</p>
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
        className="shrink-0 p-2 border border-sand rounded-lg hover:bg-terracotta hover:text-white hover:border-terracotta transition-colors"
      >
        <ShoppingBag size={14} />
      </button>
    </div>
  )
}

export default function CartBundles() {
  const { h8cart, cart, h4, country, addToCart } = useStore()

  if (h8cart === 'A') return null

  const cartIds = cart.map((c) => c.productId)

  if (h8cart === 'B') {
    const seen = new Set<string>(cart.map((c) => c.productId))
    const makersSeen = new Set<string>(cart.map((c) => c.maker))
    const suggestions: Product[] = []

    for (const cartItem of cart) {
      const product = products.find((p) => p.id === cartItem.productId)
      if (!product) continue
      for (const coId of product.coPurchaseIds) {
        if (seen.has(coId)) continue
        const co = products.find((p) => p.id === coId)
        if (!co || makersSeen.has(co.maker)) continue
        seen.add(coId)
        makersSeen.add(co.maker)
        suggestions.push(co)
        if (suggestions.length >= 2) break
      }
      if (suggestions.length >= 2) break
    }

    if (suggestions.length === 0) return null

    return (
      <div className="border border-sand rounded-xl p-4 bg-cream/50">
        <h3 className="font-serif text-lg text-ink mb-3">You might also like</h3>
        <div className="space-y-2">
          {suggestions.map((p) => <AlgoCard key={p.id} product={p} />)}
        </div>
      </div>
    )
  }

  // Variant C — curated gift bundle with maker story
  const bundle = curatedBundles.find((b) =>
    b.productIds.some((id) => cartIds.includes(id))
  ) ?? curatedBundles[0]

  const bundleProducts = bundle.productIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => !!p && !cartIds.includes(p.id))

  if (bundleProducts.length === 0) return null

  // Pick the first maker we can tell a story about
  const heroProduct = bundleProducts[0]
  const story = makerStories[heroProduct.maker]

  const totalUSD = bundleProducts.reduce((s, p) => s + p.priceUSD, 0)
  const { headline: totalPrice } = getDisplayPrice(totalUSD, country, h4)

  return (
    <div className="border border-sand rounded-xl overflow-hidden">
      <div className="bg-sage/20 px-4 py-3">
        <h3 className="font-serif text-lg text-ink">Make it a gift</h3>
        <p className="text-sm text-muted">{bundle.caption}</p>
      </div>

      {story && (
        <div className="flex gap-3 items-start p-4 border-b border-sand bg-white">
          <div className="relative w-12 h-12 rounded-full overflow-hidden bg-sand/40 shrink-0">
            <Image src={story.photo} alt={heroProduct.maker} fill className="object-cover" sizes="48px" />
          </div>
          <div>
            <p className="text-sm font-medium text-ink">{heroProduct.maker}</p>
            <p className="text-xs text-muted">{heroProduct.makerCountry}</p>
            <p className="text-sm text-charcoal mt-1 leading-snug">{story.story}</p>
          </div>
        </div>
      )}

      <div className="p-4 space-y-2">
        {bundleProducts.map((p) => <AlgoCard key={p.id} product={p} />)}
        <button
          onClick={() =>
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
          }
          className="w-full py-2.5 bg-terracotta hover:bg-terracotta-dark text-white font-medium rounded-lg transition-colors text-sm mt-2"
        >
          Add all to cart — {totalPrice}
        </button>
      </div>
    </div>
  )
}
