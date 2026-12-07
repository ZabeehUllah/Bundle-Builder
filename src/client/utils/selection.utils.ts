import { SELECTION_MODE } from '@/client/constants/catalog.constants'
import type { Product, Step } from '@/client/types/catalog.types'
import type { LineKey } from '@/client/types/bundle.types'
import { getLineKey } from './line-key.utils'

export const getProductLineKeys = (product: Product): LineKey[] =>
  product.variants?.length
    ? product.variants.map((variant) => getLineKey(product.id, variant.id))
    : [getLineKey(product.id)]

export const getProductTotalQuantity = (
  product: Product,
  quantities: Record<LineKey, number>,
): number =>
  getProductLineKeys(product).reduce(
    (sum, key) => sum + (quantities[key] ?? 0),
    0,
  )

export const countSelectedProducts = (
  products: Product[],
  quantities: Record<LineKey, number>,
): number =>
  products.filter((product) => getProductTotalQuantity(product, quantities) > 0)
    .length

export const getSingleSelectStepIds = (steps: Step[]): Set<string> =>
  new Set(
    steps
      .filter((step) => step.selection === SELECTION_MODE.SINGLE)
      .map((step) => step.id),
  )
