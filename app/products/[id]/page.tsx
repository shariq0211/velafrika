'use client'

import { useParams, useRouter } from 'next/navigation'
import Image from 'next/image'
import { useState } from 'react'
import { ShoppingBag, ArrowLeft } from 'lucide-react'
import Header from '@/components/Header'
import PriceDisplay from '@/components/PriceDisplay'
import CrossSell from '@/components/CrossSell'
import VariantToggle from '@/components/VariantToggle'
import VariantSummary from '@/components/VariantSummary'
import { products } from '@/lib/fixtures'
import { useStore } from '@/lib/store'

const h4Captions = {
  A: 'A: control — USD only, duty calculated at checkout',
  B: 'B: local currency, landed cost rolled in',
  C: 'C: local currency + expandable duty breakdown',
}

const h8Captions = {
  A: 'A: control — no cross-sell',
  B: 'B: rules-based co-purchase pairs, diversity nudge',
  C: 'C: curated bundle with editorial caption + single CTA',
}

export default function ProductPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const { h4, setH4, h8pdp, setH8pdp, addToCart } = useStore()
  const [selectedImage, setSelectedImage] = useState(0)
  const [added, setAdded] = useState(false)

  const product = products.find((p) => p.id === id)
  if (!product) {
    return (
      <div className="flex flex-col min-h-screen bg-cream">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-muted">Product not found.</p>
        </main>
      </div>
    )
  }

  function handleAddToCart() {
    addToCart({
      productId: product!.id,
      priceUSD: product!.priceUSD,
      title: product!.title,
      maker: product!.maker,
      makerCountry: product!.makerCountry,
      image: product!.images[0],
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <div className="flex flex-col min-h-screen bg-cream">
      <Header />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-6">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-1.5 text-sm text-muted hover:text-charcoal mb-6 transition-colors"
        >
          <ArrowLeft size={15} /> Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Images */}
          <div>
            <div className="relative aspect-square rounded-xl overflow-hidden bg-sand/40 border border-sand mb-3">
              <Image
                src={product.images[selectedImage]}
                alt={product.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-2">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`relative w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                      selectedImage === i ? 'border-terracotta' : 'border-sand'
                    }`}
                  >
                    <Image src={img} alt="" fill className="object-cover" sizes="64px" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col gap-5">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm text-muted">{product.makerCountry}</span>
                <span className="text-sand">·</span>
                <span className="text-sm text-muted">{product.category}</span>
              </div>
              <h1 className="font-serif text-3xl text-ink mb-1">{product.title}</h1>
              <p className="text-sm text-muted mb-4">by {product.maker}</p>
              <p className="text-charcoal leading-relaxed text-sm">{product.shortStory}</p>
              <p className="text-sm text-muted mt-2">Materials: {product.materials}</p>
            </div>

            {/* H4 test block */}
            <div className="flex gap-4 items-start">
              <div className="flex-1">
                <PriceDisplay priceUSD={product.priceUSD} size="lg" />
              </div>
              <VariantToggle
                label="H4 · Price"
                current={h4}
                onChange={setH4}
                captions={h4Captions}
              />
            </div>

            <button
              onClick={handleAddToCart}
              className={`w-full py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 ${
                added
                  ? 'bg-sage-dark text-white'
                  : 'bg-terracotta hover:bg-terracotta-dark text-white'
              }`}
            >
              <ShoppingBag size={17} />
              {added ? 'Added to cart' : 'Add to cart'}
            </button>
          </div>
        </div>

        {/* H8 cross-sell */}
        <div className="mt-12">
          <div className="flex flex-col sm:flex-row gap-6 sm:items-start">
            <div className="flex-1">
              <CrossSell currentProduct={product} />
            </div>
            <div className="sm:w-64">
              <VariantToggle
                label="H8 · Cross-sell"
                current={h8pdp}
                onChange={setH8pdp}
                captions={h8Captions}
              />
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-sand py-4 text-center text-sm text-muted">
        Demo prototype · Built for Thoughtworks case study · Wakanda team × Vel&rsquo;Afrika
      </footer>

      <VariantSummary />
    </div>
  )
}
