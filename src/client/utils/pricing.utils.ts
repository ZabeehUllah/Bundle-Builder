import type { Catalog, Cents, Product } from '@/client/types/catalog.types'
import type {
  BundleTotals,
  LineKey,
  ReviewLine,
  ReviewLineGroup,
} from '@/client/types/bundle.types'
import { getLineKey } from './line-key.utils'

const getCompareAtCents = (product: Product): Cents =>
  product.compareAtCents ?? product.priceCents

export const buildReviewLines = (
  products: Product[],
  quantities: Record<LineKey, number>,
): ReviewLine[] =>
  products.flatMap((product) => {
    const variants = product.variants?.length ? product.variants : [undefined]

    return variants.flatMap((variant) => {
      const key = getLineKey(product.id, variant?.id)
      const quantity = quantities[key] ?? 0
      if (quantity <= 0) {
        return []
      }

      return [
        {
          key,
          product,
          variant,
          quantity,
          totalCents: product.priceCents * quantity,
          compareAtTotalCents: getCompareAtCents(product) * quantity,
        },
      ]
    })
  })

export const groupReviewLines = (
  lines: ReviewLine[],
  groups: Catalog['reviewGroups'],
): ReviewLineGroup[] =>
  groups
    .map(({ category, label }) => ({
      category,
      label,
      lines: lines.filter((line) => line.product.category === category),
    }))
    .filter((group) => group.lines.length > 0)

const sumBy = <T>(items: T[], select: (item: T) => number): number =>
  items.reduce((sum, item) => sum + select(item), 0)

export const computeTotals = (
  lines: ReviewLine[],
  shipping: Catalog['shipping'],
  financingMonths: number,
): BundleTotals => {
  const totalCents =
    sumBy(lines, (line) => line.totalCents) + shipping.priceCents
  const compareAtTotalCents = Math.max(
    totalCents,
    sumBy(lines, (line) => line.compareAtTotalCents) + shipping.priceCents,
  )

  return {
    totalCents,
    compareAtTotalCents,
    savingsCents: compareAtTotalCents - totalCents,
    financingMonthlyCents:
      financingMonths > 0 ? Math.ceil(totalCents / financingMonths) : 0,
  }
}
