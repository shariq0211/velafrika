'use client'

import Link from 'next/link'
import { ShoppingBag } from 'lucide-react'
import { useStore } from '@/lib/store'
import CountryPicker from './CountryPicker'

export default function Header() {
  const cart = useStore((s) => s.cart)
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0)

  return (
    <header className="sticky top-0 z-50 bg-cream border-b border-sand">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        <Link href="/" className="font-serif text-2xl text-terracotta tracking-tight select-none">
          Vel&rsquo;Afrika
        </Link>

        <div className="flex items-center gap-4">
          <CountryPicker />
          <Link href="/cart" className="relative p-1">
            <ShoppingBag size={22} className="text-charcoal" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-terracotta text-white text-[10px] font-semibold rounded-full w-4 h-4 flex items-center justify-center">
                {totalItems > 9 ? '9+' : totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  )
}
