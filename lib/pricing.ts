import { Country } from './fixtures'

export type H4Variant = 'A' | 'B' | 'C'

export type PriceBreakdown = {
  productLocal: number
  shipping: number
  importDuty: number
  vat: number
  total: number
  currency: string
  locale: string
}

const SHIPPING_USD = 12

export function formatCurrency(amount: number, locale: string, currency: string): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount)
}

export function computeBreakdown(priceUSD: number, country: Country): PriceBreakdown {
  const productLocal = priceUSD * country.fxToUSD
  const shippingLocal = SHIPPING_USD * country.fxToUSD
  const dutyBase = productLocal * country.dutyRate
  const vatBase = (productLocal + shippingLocal + dutyBase) * country.vatRate
  const total = productLocal + shippingLocal + dutyBase + vatBase

  return {
    productLocal,
    shipping: shippingLocal,
    importDuty: dutyBase,
    vat: vatBase,
    total,
    currency: country.currency,
    locale: country.locale,
  }
}

export function getLandedPrice(priceUSD: number, country: Country): number {
  const bd = computeBreakdown(priceUSD, country)
  return bd.total
}

export function getDisplayPrice(
  priceUSD: number,
  country: Country,
  variant: H4Variant
): { headline: string; tagline: string | null } {
  if (variant === 'A') {
    return {
      headline: formatCurrency(priceUSD, 'en-US', 'USD'),
      tagline: 'Duty & taxes calculated at checkout',
    }
  }

  if (variant === 'B') {
    const landed = getLandedPrice(priceUSD, country)
    return {
      headline: formatCurrency(landed, country.locale, country.currency),
      tagline: 'Landed price. No surprises at checkout.',
    }
  }

  // Variant C
  const productLocal = priceUSD * country.fxToUSD
  return {
    headline: formatCurrency(productLocal, country.locale, country.currency),
    tagline: null, // breakdown is shown separately
  }
}

export function cartTotal(items: { priceUSD: number; qty: number }[]): number {
  return items.reduce((sum, item) => sum + item.priceUSD * item.qty, 0)
}
