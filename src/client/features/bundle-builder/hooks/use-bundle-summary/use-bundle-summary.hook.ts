import { useMemo } from 'react'
import type { BundleTotals, ReviewLineGroup } from '@/client/types/bundle.types'
import {
  buildReviewLines,
  computeTotals,
  groupReviewLines,
} from '@/client/utils/pricing.utils'
import { useBundle } from '../use-bundle/use-bundle.hook'

interface BundleSummary {
  groups: ReviewLineGroup[]
  totals: BundleTotals
  isEmpty: boolean
}

export const useBundleSummary = (): BundleSummary => {
  const { catalog, state } = useBundle()

  return useMemo(() => {
    const lines = buildReviewLines(catalog.products, state.quantities)
    return {
      groups: groupReviewLines(lines, catalog.reviewGroups),
      totals: computeTotals(lines, catalog.shipping, catalog.financingMonths),
      isEmpty: lines.length === 0,
    }
  }, [catalog, state.quantities])
}
