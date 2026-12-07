import { useCallback } from 'react'
import type { Cents } from '@/client/types/catalog.types'
import { formatCents } from '@/client/utils/currency.utils'
import { useCatalogData } from '../use-catalog-data/use-catalog-data.hook'

export const useMoney = () => {
  const { locale, currency } = useCatalogData()
  return useCallback(
    (cents: Cents) => formatCents(cents, locale, currency),
    [locale, currency],
  )
}
