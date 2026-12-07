import type { Cents, Product, ProductVariant } from './catalog.types'

export type LineKey = string

export interface BundleState {
  quantities: Record<LineKey, number>
  activeVariants: Record<string, string>
}

export interface ReviewLine {
  key: LineKey
  product: Product
  variant?: ProductVariant
  quantity: number
  totalCents: Cents
  compareAtTotalCents: Cents
}

export interface ReviewLineGroup {
  category: string
  label: string
  lines: ReviewLine[]
}

export interface BundleTotals {
  totalCents: Cents
  compareAtTotalCents: Cents
  savingsCents: Cents
  financingMonthlyCents: Cents
}
