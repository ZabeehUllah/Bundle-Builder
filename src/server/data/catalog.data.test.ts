import { describe, expect, it } from 'vitest'
import rawCatalog from './catalog.json'
import { catalogSchema } from '@/shared/schemas/catalog.schema'

describe('catalog data and schema', () => {
  it('accepts the catalog data', () => {
    const catalog = catalogSchema.parse(rawCatalog)
    expect(catalog.steps.map((step) => step.id)).toEqual(['cameras', 'plan', 'sensors', 'protection'])
    const hub = catalog.products.find((product) => product.id === 'sense-hub')
    expect(hub).toMatchObject({ required: true, minQuantity: 1, maxQuantity: 1, initialQuantity: 1, priceCents: 0 })
    // Figma shrinks only the floodlight card's text so its long name fits on one row.
    const compact = catalog.products.filter((product) => product.compactText).map((product) => product.id)
    expect(compact).toEqual(['cam-floodlight-v2'])
  })

  it('rejects non-integer prices', () => {
    const broken = structuredClone(rawCatalog)
    broken.products[0]!.priceCents = 27.98
    expect(catalogSchema.safeParse(broken).success).toBe(false)
  })

  it('rejects duplicate product IDs and unknown steps', () => {
    const duplicate = structuredClone(rawCatalog)
    duplicate.products[1]!.id = 'cam-v4'
    expect(catalogSchema.safeParse(duplicate).success).toBe(false)

    const unknownStep = structuredClone(rawCatalog)
    unknownStep.products[0]!.stepId = 'nope'
    expect(catalogSchema.safeParse(unknownStep).success).toBe(false)
  })
})

describe('catalog cross-references', () => {
  it('rejects products whose category has no review group', () => {
    const orphan = structuredClone(rawCatalog)
    orphan.products[0]!.category = 'gadgets'
    const result = catalogSchema.safeParse(orphan)
    expect(result.success).toBe(false)
    expect(result.error?.issues[0]?.message).toMatch(/No review group/)
  })
})
