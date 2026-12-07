import type { LineKey } from '@/client/types/bundle.types'
import type { BUNDLE_ACTION } from './bundle-builder.constants'

export type BundleAction =
  | {
      type: typeof BUNDLE_ACTION.SET_QUANTITIES
      updates: Record<LineKey, number>
    }
  | {
      type: typeof BUNDLE_ACTION.SELECT_VARIANT
      productId: string
      variantId: string
    }
