import type { Cents } from '@/client/types/catalog.types'

const formatterCache = new Map<string, Intl.NumberFormat>()

const getFormatter = (locale: string, currency: string): Intl.NumberFormat => {
  const cacheKey = `${locale}|${currency}`
  let formatter = formatterCache.get(cacheKey)
  if (!formatter) {
    formatter = new Intl.NumberFormat(locale, { style: 'currency', currency })
    formatterCache.set(cacheKey, formatter)
  }
  return formatter
}

export const formatCents = (
  cents: Cents,
  locale = 'en-US',
  currency = 'USD',
): string => getFormatter(locale, currency).format(cents / 100)
