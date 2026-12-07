import { createContext } from 'react'
import type { Catalog, Product } from '@/client/types/catalog.types'
import type { BundleState } from '@/client/types/bundle.types'

export interface BundleContextValue {
  catalog: Catalog
  state: BundleState
  getQuantity: (productId: string, variantId?: string) => number
  getActiveVariantId: (product: Product) => string | undefined
  setQuantity: (
    product: Product,
    variantId: string | undefined,
    quantity: number,
  ) => void
  selectVariant: (productId: string, variantId: string) => void
  saveSystem: () => boolean
}

export const BundleContext = createContext<BundleContextValue | null>(null)
