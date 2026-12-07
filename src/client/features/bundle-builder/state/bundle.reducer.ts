import type { BundleState } from '@/client/types/bundle.types'
import type { BundleAction } from '../bundle-builder.types'
import { BUNDLE_ACTION } from '../bundle-builder.constants'

export const bundleReducer = (
  state: BundleState,
  action: BundleAction,
): BundleState => {
  switch (action.type) {
    case BUNDLE_ACTION.SET_QUANTITIES: {
      const quantities = { ...state.quantities }
      for (const [key, quantity] of Object.entries(action.updates)) {
        if (quantity > 0) {
          quantities[key] = quantity
        } else {
          delete quantities[key]
        }
      }
      return { ...state, quantities }
    }
    case BUNDLE_ACTION.SELECT_VARIANT:
      if (state.activeVariants[action.productId] === action.variantId) {
        return state
      }
      return {
        ...state,
        activeVariants: {
          ...state.activeVariants,
          [action.productId]: action.variantId,
        },
      }
    default:
      return state
  }
}
