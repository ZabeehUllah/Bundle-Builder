import type { BillingType, Cents } from '@/client/types/catalog.types'

export type PriceTone = 'card' | 'review'

export interface PriceStackProps {
  priceCents: Cents
  compareAtCents?: Cents
  billing?: BillingType
  tone?: PriceTone
}
