'use client'

import Header from '@/components/Header'
import ProductCard from '@/components/ProductCard'
import VariantSummary from '@/components/VariantSummary'
import { products } from '@/lib/fixtures'

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-cream">
      <Header />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-8">
        <div className="mb-8">
          <h1 className="font-serif text-3xl sm:text-4xl text-ink mb-2">Made by Africa, for the world</h1>
          <p className="text-muted text-base">Discover goods from makers across the continent — each with a story, each shipped direct.</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>
      <footer className="border-t border-sand py-4 text-center text-sm text-muted">
        Demo prototype · Built for Thoughtworks case study · Wakanda team × Vel&rsquo;Afrika
      </footer>
      <VariantSummary />
    </div>
  )
}
