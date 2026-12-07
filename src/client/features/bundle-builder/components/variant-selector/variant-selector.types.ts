import type { ProductVariant } from '@/client/types/catalog.types'

export interface VariantSelectorProps {
  productName: string
  variants: ProductVariant[]
  value: string | undefined
  onChange: (variantId: string) => void
}
