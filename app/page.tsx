'use client'

import { useState } from 'react'
import { useProducts } from '@/hooks/useProducts'
import ProductGrid from '@/components/ProductGrid'
import Filters from '@/components/Filters'

export default function Home() {
  const { data: products = [] } = useProducts()

  const [minPrice, setMinPrice] = useState(0)
  const [minRating, setMinRating] = useState(0)
  const [sort, setSort] = useState('')

  let filtered = products
    .filter(p => p.price >= minPrice)
    .filter(p => p.rating.rate >= minRating)

  if (sort === 'price') {
    filtered = [...filtered].sort((a, b) => a.price - b.price)
  }

  if (sort === 'name') {
    filtered = [...filtered].sort((a, b) =>
      a.title.localeCompare(b.title)
    )
  }

  return (
    <div>
      <Filters
        setMinPrice={setMinPrice}
        setMinRating={setMinRating}
        setSort={setSort}
      />
      <ProductGrid products={filtered} />
    </div>
  )
}
