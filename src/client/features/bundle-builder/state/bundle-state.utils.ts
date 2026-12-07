import type { Catalog, Product } from '@/client/types/catalog.types'
import type { BundleState } from '@/client/types/bundle.types'
import { clampQuantity } from '@/client/utils/quantity.utils'
import { getLineKey } from '@/client/utils/line-key.utils'

const getDefaultVariantId = (product: Product): string | undefined =>
  product.variants?.find((variant) => (variant.initialQuantity ?? 0) > 0)?.id ??
  product.variants?.[0]?.id

export const createInitialState = (catalog: Catalog): BundleState => {
  const quantities: BundleState['quantities'] = {}
  const activeVariants: BundleState['activeVariants'] = {}

  for (const product of catalog.products) {
    const defaultVariantId = getDefaultVariantId(product)
    if (defaultVariantId) {
      activeVariants[product.id] = defaultVariantId
    }

    if (product.variants?.length) {
      for (const variant of product.variants) {
        quantities[getLineKey(product.id, variant.id)] =
          variant.initialQuantity ?? 0
      }
    } else {
      quantities[getLineKey(product.id)] = product.initialQuantity ?? 0
    }
  }

  return sanitizeState({ quantities, activeVariants }, catalog)
}

export const sanitizeState = (
  state: Partial<BundleState>,
  catalog: Catalog,
): BundleState => {
  const quantities: BundleState['quantities'] = {}
  const activeVariants: BundleState['activeVariants'] = {}
  const sourceQuantities = state.quantities ?? {}
  const sourceVariants = state.activeVariants ?? {}

  for (const product of catalog.products) {
    const variantIds = product.variants?.map((variant) => variant.id) ?? []

    if (variantIds.length) {
      const requested = sourceVariants[product.id]
      activeVariants[product.id] =
        requested && variantIds.includes(requested)
          ? requested
          : (getDefaultVariantId(product) ?? '')
    }

    const keys = variantIds.length
      ? variantIds.map((variantId) => getLineKey(product.id, variantId))
      : [getLineKey(product.id)]

    for (const key of keys) {
      const raw = Number(sourceQuantities[key] ?? 0)
      const quantity = clampQuantity(Number.isFinite(raw) ? raw : 0, {
        ...product,
        minQuantity: 0,
      })
      if (quantity > 0) {
        quantities[key] = quantity
      }
    }

    const minQuantity = product.minQuantity ?? 0
    const firstKey = keys[0]
    const productTotal = keys.reduce(
      (sum, key) => sum + (quantities[key] ?? 0),
      0,
    )
    if (firstKey && productTotal < minQuantity) {
      quantities[firstKey] = minQuantity
    }
  }

  return { quantities, activeVariants }
}
