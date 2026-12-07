import { useCallback } from 'react'

import { useBundle } from '../../hooks/use-bundle/use-bundle.hook'
import type { Product } from '@/client/types/catalog.types'
import { getProductTotalQuantity } from '@/client/utils/selection.utils'

export const useProductCard = (product: Product) => {
  const { state, getActiveVariantId, getQuantity, setQuantity, selectVariant } =
    useBundle()

  const activeVariantId = getActiveVariantId(product)
  const activeVariant = product.variants?.find(
    (variant) => variant.id === activeVariantId,
  )
  const quantity = getQuantity(product.id, activeVariantId)
  const isSelected = getProductTotalQuantity(product, state.quantities) > 0

  const image = activeVariant?.image ?? product.image
  const imageAlt = activeVariant
    ? `${product.name} in ${activeVariant.label}`
    : product.name
  const lineLabel = activeVariant
    ? `${product.name} (${activeVariant.label})`
    : product.name

  const handleQuantityChange = useCallback(
    (next: number) => setQuantity(product, activeVariantId, next),
    [product, activeVariantId, setQuantity],
  )

  const handleToggleSelected = useCallback(
    () => setQuantity(product, activeVariantId, quantity > 0 ? 0 : 1),
    [product, activeVariantId, quantity, setQuantity],
  )

  const handleSelectVariant = useCallback(
    (variantId: string) => selectVariant(product.id, variantId),
    [product.id, selectVariant],
  )

  return {
    activeVariantId,
    quantity,
    isSelected,
    image,
    imageAlt,
    lineLabel,
    handleQuantityChange,
    handleToggleSelected,
    handleSelectVariant,
  }
}
