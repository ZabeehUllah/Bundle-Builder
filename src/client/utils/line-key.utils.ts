import type { LineKey } from '@/client/types/bundle.types'

const SEPARATOR = ':'

export const getLineKey = (productId: string, variantId?: string): LineKey =>
  variantId ? `${productId}${SEPARATOR}${variantId}` : productId
