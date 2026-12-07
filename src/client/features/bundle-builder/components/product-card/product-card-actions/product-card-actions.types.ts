import type { Product, SelectionMode } from '@/client/types/catalog.types'

export interface ProductCardActionsProps {
  product: Product
  selectionMode: SelectionMode
  quantity: number
  lineLabel: string
  onQuantityChange: (quantity: number) => void
  onToggleSelected: () => void
}
