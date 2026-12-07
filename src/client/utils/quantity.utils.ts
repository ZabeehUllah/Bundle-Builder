import { DEFAULT_MAX_QUANTITY } from '@/client/constants/common.constants'
import type { Product } from '@/client/types/catalog.types'

export const getMinQuantity = (product: Product): number =>
  product.minQuantity ?? 0

export const getMaxQuantity = (product: Product): number =>
  product.maxQuantity ?? DEFAULT_MAX_QUANTITY

export const clampQuantity = (quantity: number, product: Product): number => {
  if (!Number.isFinite(quantity)) {
    return getMinQuantity(product)
  }
  return Math.min(
    getMaxQuantity(product),
    Math.max(getMinQuantity(product), Math.trunc(quantity)),
  )
}
