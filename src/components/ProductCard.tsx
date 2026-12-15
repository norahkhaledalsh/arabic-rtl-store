//
//  ProductCard.tsx
//  
//
//  Created by Luminous on 01/07/1448 AH.
//
import type { Product } from '../types'
import { formatPrice, type Numerals } from '../lib/format'

type ProductCardProps = {
  product: Product
  numerals: Numerals
}

export function ProductCard({ product, numerals }: ProductCardProps) {
  return (
    <article>
          <h3>{product.name}</h3>
          <p>{product.category}</p>
          <p>{formatPrice(product.priceHalalas, numerals)}</p>
    </article>
  )
}
