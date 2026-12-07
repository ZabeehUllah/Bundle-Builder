import { useCallback, useMemo, useReducer } from 'react'
import type { FC, ReactNode } from 'react'
import type { Catalog, Product } from '@/client/types/catalog.types'
import type { BundleState } from '@/client/types/bundle.types'
import { clampQuantity } from '@/client/utils/quantity.utils'
import { getLineKey } from '@/client/utils/line-key.utils'
import {
  getProductLineKeys,
  getSingleSelectStepIds,
} from '@/client/utils/selection.utils'
import { BUNDLE_ACTION } from '../bundle-builder.constants'
import { bundleReducer } from '../state/bundle.reducer'
import { createInitialState } from '../state/bundle-state.utils'
import {
  loadSavedSystem,
  saveSystem as persistSystem,
} from '../state/bundle-persistence.utils'
import { BundleContext, type BundleContextValue } from './bundle.context'

interface BundleProviderProps {
  catalog: Catalog
  children: ReactNode
}

const initState = (catalog: Catalog): BundleState =>
  loadSavedSystem(catalog) ?? createInitialState(catalog)

export const BundleProvider: FC<BundleProviderProps> = ({
  catalog,
  children,
}) => {
  const [state, dispatch] = useReducer(bundleReducer, catalog, initState)

  const singleSelectStepIds = useMemo(
    () => getSingleSelectStepIds(catalog.steps),
    [catalog.steps],
  )

  const getQuantity = useCallback(
    (productId: string, variantId?: string) =>
      state.quantities[getLineKey(productId, variantId)] ?? 0,
    [state.quantities],
  )

  const getActiveVariantId = useCallback(
    (product: Product) =>
      state.activeVariants[product.id] ?? product.variants?.[0]?.id,
    [state.activeVariants],
  )

  const setQuantity = useCallback(
    (product: Product, variantId: string | undefined, quantity: number) => {
      const updates: Record<string, number> = {
        [getLineKey(product.id, variantId)]: clampQuantity(quantity, product),
      }

      // In single-selection steps (e.g. the plan) choosing one option clears the others.
      if (quantity > 0 && singleSelectStepIds.has(product.stepId)) {
        catalog.products
          .filter(
            (other) =>
              other.stepId === product.stepId && other.id !== product.id,
          )
          .flatMap(getProductLineKeys)
          .forEach((key) => {
            updates[key] = 0
          })
      }

      dispatch({ type: BUNDLE_ACTION.SET_QUANTITIES, updates })
    },
    [catalog.products, singleSelectStepIds],
  )

  const selectVariant = useCallback((productId: string, variantId: string) => {
    dispatch({ type: BUNDLE_ACTION.SELECT_VARIANT, productId, variantId })
  }, [])

  const saveSystem = useCallback(() => persistSystem(state), [state])

  const value = useMemo<BundleContextValue>(
    () => ({
      catalog,
      state,
      getQuantity,
      getActiveVariantId,
      setQuantity,
      selectVariant,
      saveSystem,
    }),
    [
      catalog,
      state,
      getQuantity,
      getActiveVariantId,
      setQuantity,
      selectVariant,
      saveSystem,
    ],
  )

  return (
    <BundleContext.Provider value={value}>{children}</BundleContext.Provider>
  )
}
