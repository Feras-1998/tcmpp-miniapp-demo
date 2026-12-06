import type { ProductSummary } from '../services/types'

/** 12.5 -> "$12.50" */
export function formatPrice(value: number): string {
  return `$${value.toFixed(2)}`
}

/** Price before the discount: 90 at 10% off -> 100 */
export function priceBeforeDiscount(price: number, discountPercentage: number): number {
  return price / (1 - discountPercentage / 100)
}

/** A Date -> "14:05:09" */
export function formatTime(date: Date): string {
  const pad = (n: number) => (n < 10 ? `0${n}` : String(n))
  return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
}

/** What <product-card> shows: the product plus ready-made display strings. */
export interface ProductCardData extends ProductSummary {
  priceText: string
  originalPriceText: string
}

/**
 * Build display strings in JS before setData. WXML expressions cannot call
 * JS functions such as toFixed, so templates should get values ready to print.
 */
export function toProductCard(product: ProductSummary): ProductCardData {
  return {
    ...product,
    priceText: formatPrice(product.price),
    originalPriceText:
      product.discountPercentage >= 1
        ? formatPrice(priceBeforeDiscount(product.price, product.discountPercentage))
        : ''
  }
}
