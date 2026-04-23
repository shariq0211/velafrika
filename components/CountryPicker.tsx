'use client'

import { useStore } from '@/lib/store'
import { countries } from '@/lib/fixtures'

export default function CountryPicker() {
  const { country, setCountry } = useStore()

  return (
    <select
      value={country.code}
      onChange={(e) => setCountry(e.target.value)}
      className="text-sm bg-cream border border-sand rounded px-2 py-1 text-charcoal cursor-pointer focus:outline-none focus:border-sage"
    >
      {countries.map((c) => (
        <option key={c.code} value={c.code}>
          {c.flag} {c.code}
        </option>
      ))}
    </select>
  )
}
