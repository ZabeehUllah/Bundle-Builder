import { beforeEach, describe, expect, it } from 'vitest'

import rawCatalog from '@/server/data/catalog.json'
import { catalogSchema } from '@/shared/schemas/catalog.schema'
import { BUNDLE_ACTION } from '@/client/features/bundle-builder/bundle-builder.constants'
import { bundleReducer } from '@/client/features/bundle-builder/state/bundle.reducer'
import {
  createInitialState,
  sanitizeState,
} from '@/client/features/bundle-builder/state/bundle-state.utils'
import {
  loadSavedSystem,
  saveSystem,
} from '@/client/features/bundle-builder/state/bundle-persistence.utils'
import {
  buildReviewLines,
  computeTotals,
} from '@/client/utils/pricing.utils'
import { countSelectedProducts } from '@/client/utils/selection.utils'

const catalog = catalogSchema.parse(rawCatalog)

const totalsFor = (quantities: Record<string, number>) =>
  computeTotals(
    buildReviewLines(catalog.products, quantities),
    catalog.shipping,
    catalog.financingMonths,
  )

describe('initial state', () => {
  it('seeds the quantities shown in the design', () => {
    const { quantities, activeVariants } = createInitialState(catalog)

    expect(quantities).toEqual({
      'cam-v4:white': 1,
      'cam-pan-v3:white': 2,
      'cam-unlimited': 1,
      'sense-motion-sensor': 2,
      'sense-hub': 1,
      'microsd-256': 2,
    })
    expect(activeVariants['cam-v4']).toBe('white')
  })

  it('produces the design totals', () => {
    const totals = totalsFor(createInitialState(catalog).quantities)

    expect(totals).toEqual({
      totalCents: 20987,
      compareAtTotalCents: 26079,
      savingsCents: 5092,
      financingMonthlyCents: 1749,
    })
  })

  it('counts distinct products per step, not units or colours', () => {
    const cameras = catalog.products.filter((p) => p.stepId === 'cameras')
    const quantities = {
      'cam-v4:white': 3,
      'cam-v4:black': 2,
      'duo-cam-doorbell': 1,
    }

    expect(countSelectedProducts(cameras, quantities)).toBe(2)
  })
})

describe('bundle reducer', () => {
  it('tracks each colour of a product separately', () => {
    let state = createInitialState(catalog)
    state = bundleReducer(state, {
      type: BUNDLE_ACTION.SET_QUANTITIES,
      updates: { 'cam-v4:white': 2 },
    })
    state = bundleReducer(state, {
      type: BUNDLE_ACTION.SELECT_VARIANT,
      productId: 'cam-v4',
      variantId: 'grey',
    })
    state = bundleReducer(state, {
      type: BUNDLE_ACTION.SET_QUANTITIES,
      updates: { 'cam-v4:grey': 1 },
    })

    expect(state.activeVariants['cam-v4']).toBe('grey')
    expect(state.quantities['cam-v4:white']).toBe(2)
    expect(state.quantities['cam-v4:grey']).toBe(1)
  })

  it('removes a line when its quantity reaches zero', () => {
    const state = bundleReducer(createInitialState(catalog), {
      type: BUNDLE_ACTION.SET_QUANTITIES,
      updates: { 'cam-v4:white': 0 },
    })

    expect(state.quantities).not.toHaveProperty('cam-v4:white')
  })

  it('returns the same state when the active colour is reselected', () => {
    const state = createInitialState(catalog)
    const next = bundleReducer(state, {
      type: BUNDLE_ACTION.SELECT_VARIANT,
      productId: 'cam-v4',
      variantId: 'white',
    })

    expect(next).toBe(state)
  })
})

describe('sanitizeState', () => {
  it('drops unknown lines, clamps quantities and enforces the hub minimum', () => {
    const state = sanitizeState(
      {
        quantities: {
          'cam-v4:purple': 4,
          'not-a-product': 1,
          'cam-v4:white': -3,
          'sense-hub': 0,
          'microsd-256': 2.7,
        },
        activeVariants: { 'cam-v4': 'purple' },
      },
      catalog,
    )

    expect(state.quantities).toEqual({ 'sense-hub': 1, 'microsd-256': 2 })
    expect(state.activeVariants['cam-v4']).toBe('white')
  })
})

describe('save for later', () => {
  beforeEach(() => window.localStorage.clear())

  it('restores exactly what was saved, including the active colour', () => {
    const saved = {
      quantities: { 'cam-v4:white': 2, 'cam-v4:grey': 1, 'sense-hub': 1 },
      activeVariants: {
        ...createInitialState(catalog).activeVariants,
        'cam-v4': 'grey',
      },
    }

    expect(saveSystem(saved)).toBe(true)
    expect(Object.keys(window.localStorage)).toEqual(['bundle-builder:system'])
    expect(loadSavedSystem(catalog)).toEqual(saved)
  })

  it('returns null when nothing is saved', () => {
    expect(loadSavedSystem(catalog)).toBeNull()
  })

  it('ignores corrupt or outdated saves', () => {
    window.localStorage.setItem('bundle-builder:system', '{not json')
    expect(loadSavedSystem(catalog)).toBeNull()

    window.localStorage.setItem(
      'bundle-builder:system',
      JSON.stringify({ version: 999, state: { quantities: {} } }),
    )
    expect(loadSavedSystem(catalog)).toBeNull()
  })
})

describe('edge cases', () => {
  it('fills in a missing or partial saved state', () => {
    const state = sanitizeState({}, catalog)

    expect(state.quantities).toEqual({ 'sense-hub': 1 })
    expect(state.activeVariants['cam-pan-v3']).toBe('white')
  })

  it('treats non-numeric quantities as zero', () => {
    const state = sanitizeState(
      { quantities: { 'microsd-256': 'lots' as unknown as number } },
      catalog,
    )

    expect(state.quantities).not.toHaveProperty('microsd-256')
  })

  it('ignores unknown actions', () => {
    const state = createInitialState(catalog)
    const unknown = { type: 'unknown' } as unknown as Parameters<
      typeof bundleReducer
    >[1]

    expect(bundleReducer(state, unknown)).toBe(state)
  })

  it('skips financing when there is no financing term', () => {
    const totals = computeTotals(
      buildReviewLines(catalog.products, { 'microsd-256': 1 }),
      catalog.shipping,
      0,
    )

    expect(totals.financingMonthlyCents).toBe(0)
    expect(totals.totalCents).toBe(2098)
  })
})
