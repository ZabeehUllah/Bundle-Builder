import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ThemeProvider } from '@mui/material'

import rawCatalog from '@/server/data/catalog.json'
import { catalogSchema } from '@/shared/schemas/catalog.schema'
import type { Catalog } from '@/shared/types/catalog.types'
import { CatalogContext } from '@/client/context/catalog.context'
import { BundleProvider } from '@/client/features/bundle-builder/context/bundle-provider.component'
import { BundleBuilder } from '@/client/features/bundle-builder/bundle-builder.component'
import { theme } from '@/client/styles/theme'

const catalog = catalogSchema.parse(rawCatalog)

const renderBuilder = (source: Catalog = catalog) =>
  render(
    <ThemeProvider theme={theme}>
      <CatalogContext.Provider value={source}>
        <BundleProvider catalog={source}>
          <BundleBuilder />
        </BundleProvider>
      </CatalogContext.Provider>
    </ThemeProvider>,
  )

const getStepHeader = (title: string) =>
  screen.getByRole('button', {
    name: (name) => name.includes(title) && !name.startsWith('Next'),
  })
const getCard = (name: string) => screen.getByRole('article', { name })
const getReview = () =>
  screen.getByRole('complementary', { name: 'Your security system' })

const getStepper = (container: HTMLElement, label: string) =>
  within(container).getByRole('group', { name: `Quantity of ${label}` })
const queryStepper = (container: HTMLElement, label: string) =>
  within(container).queryByRole('group', { name: `Quantity of ${label}` })
const stepperValue = (stepper: HTMLElement) =>
  stepper.querySelector('output')?.textContent
const increase = (stepper: HTMLElement) =>
  within(stepper).getByRole('button', { name: /^Increase/ })
const decrease = (stepper: HTMLElement) =>
  within(stepper).getByRole('button', { name: /^Decrease/ })

beforeAll(() => {
  // jsdom does not implement scrolling.
  Element.prototype.scrollIntoView = vi.fn()
})

beforeEach(() => window.localStorage.clear())

describe('bundle builder', () => {
  it('loads with step 1 open and the seeded review panel', () => {
    renderBuilder()

    const cameras = getStepHeader('Choose your cameras')
    expect(cameras).toHaveAttribute('aria-expanded', 'true')
    expect(within(cameras).getByText('2 selected')).toBeInTheDocument()
    expect(
      getStepHeader('Choose your plan'),
    ).toHaveAttribute('aria-expanded', 'false')

    const review = getReview()
    for (const group of ['Cameras', 'Sensors', 'Accessories', 'Plan']) {
      expect(
        within(review).getByRole('region', { name: group }),
      ).toBeInTheDocument()
    }
    expect(within(review).getByText('$209.87')).toBeInTheDocument()
  })

  it('keeps a separate quantity for each colour', async () => {
    const user = userEvent.setup()
    renderBuilder()
    const card = getCard('Wyze Cam v4')

    await user.click(increase(getStepper(card, 'Wyze Cam v4 (White)')))
    expect(stepperValue(getStepper(card, 'Wyze Cam v4 (White)'))).toBe('2')

    // Switching colour binds the card stepper to Grey, which starts at 0.
    await user.click(within(card).getByRole('button', { name: 'Grey' }))
    expect(stepperValue(getStepper(card, 'Wyze Cam v4 (Grey)'))).toBe('0')

    // White stays in the review panel untouched.
    const review = getReview()
    expect(stepperValue(getStepper(review, 'Wyze Cam v4 (White)'))).toBe('2')
    expect(queryStepper(review, 'Wyze Cam v4 (Grey)')).toBeNull()

    await user.click(increase(getStepper(card, 'Wyze Cam v4 (Grey)')))
    expect(stepperValue(getStepper(review, 'Wyze Cam v4 (Grey)'))).toBe('1')
    expect(stepperValue(getStepper(review, 'Wyze Cam v4 (White)'))).toBe('2')

    // Switching back shows White's own count again.
    await user.click(within(card).getByRole('button', { name: 'White' }))
    expect(stepperValue(getStepper(card, 'Wyze Cam v4 (White)'))).toBe('2')

    // $209.87 + 1 × $27.98 (White) + 1 × $27.98 (Grey)
    expect(within(review).getByText('$265.83')).toBeInTheDocument()
  })

  it('keeps the card and review steppers in sync', async () => {
    const user = userEvent.setup()
    renderBuilder()
    const card = getCard('Wyze Cam Pan v3')
    const review = getReview()
    const label = 'Wyze Cam Pan v3 (White)'

    await user.click(decrease(getStepper(review, label)))
    expect(stepperValue(getStepper(card, label))).toBe('1')
    expect(within(review).getByText('$174.89')).toBeInTheDocument()

    await user.click(increase(getStepper(card, label)))
    expect(stepperValue(getStepper(review, label))).toBe('2')
    expect(within(review).getByText('$209.87')).toBeInTheDocument()
  })

  it('removes a line at zero and updates the selected count', async () => {
    const user = userEvent.setup()
    renderBuilder()
    const review = getReview()

    await user.click(decrease(getStepper(review, 'Wyze Cam v4 (White)')))

    expect(queryStepper(review, 'Wyze Cam v4 (White)')).toBeNull()
    expect(
      stepperValue(getStepper(getCard('Wyze Cam v4'), 'Wyze Cam v4 (White)')),
    ).toBe('0')
    expect(
      within(
        getStepHeader('Choose your cameras'),
      ).getByText('1 selected'),
    ).toBeInTheDocument()
  })

  it('advances to the next step with the Next button', async () => {
    const user = userEvent.setup()
    renderBuilder()

    await user.click(
      screen.getByRole('button', { name: 'Next: Choose your plan' }),
    )

    expect(
      getStepHeader('Choose your plan'),
    ).toHaveAttribute('aria-expanded', 'true')
    expect(
      getStepHeader('Choose your cameras'),
    ).toHaveAttribute('aria-expanded', 'false')
  })

  it('restores a saved system after a reload', async () => {
    const user = userEvent.setup()
    const { unmount } = renderBuilder()
    const card = getCard('Wyze Cam v4')

    await user.click(increase(getStepper(card, 'Wyze Cam v4 (White)')))
    await user.click(within(card).getByRole('button', { name: 'Grey' }))
    await user.click(increase(getStepper(card, 'Wyze Cam v4 (Grey)')))
    await user.click(
      screen.getByRole('button', { name: 'Save my system for later' }),
    )
    unmount()

    renderBuilder()
    const restoredCard = getCard('Wyze Cam v4')
    const review = getReview()
    expect(
      stepperValue(getStepper(restoredCard, 'Wyze Cam v4 (Grey)')),
    ).toBe('1')
    expect(stepperValue(getStepper(review, 'Wyze Cam v4 (White)'))).toBe('2')
    expect(within(review).getByText('$265.83')).toBeInTheDocument()
  })

  it('does not persist changes unless the system is saved', async () => {
    const user = userEvent.setup()
    const { unmount } = renderBuilder()

    await user.click(
      increase(getStepper(getCard('Wyze Cam v4'), 'Wyze Cam v4 (White)')),
    )
    unmount()

    renderBuilder()
    expect(
      stepperValue(getStepper(getReview(), 'Wyze Cam v4 (White)')),
    ).toBe('1')
  })
})

describe('accordion', () => {
  it('collapses and expands a step from its header', async () => {
    const user = userEvent.setup()
    renderBuilder()
    const cameras = getStepHeader('Choose your cameras')

    await user.click(cameras)
    expect(cameras).toHaveAttribute('aria-expanded', 'false')
    expect(within(cameras).queryByText(/selected/)).toBeNull()

    await user.click(getStepHeader('Choose your sensors'))
    expect(getStepHeader('Choose your sensors')).toHaveAttribute(
      'aria-expanded',
      'true',
    )
  })

  it('scrolls to the review panel after the last step', async () => {
    const user = userEvent.setup()
    const scroll = vi.mocked(Element.prototype.scrollIntoView)
    scroll.mockClear()
    renderBuilder()

    await user.click(getStepHeader('Add extra protection'))
    await user.click(
      screen.getByRole('button', { name: 'Next: Review your system' }),
    )

    expect(getStepHeader('Add extra protection')).toHaveAttribute(
      'aria-expanded',
      'false',
    )
    expect(scroll).toHaveBeenCalled()
    expect(getReview()).toHaveFocus()
  })

  it('scrolls the next step into view once it has opened', async () => {
    const user = userEvent.setup()
    const scroll = vi.mocked(Element.prototype.scrollIntoView)
    renderBuilder()
    scroll.mockClear()

    await user.click(
      screen.getByRole('button', { name: 'Next: Choose your plan' }),
    )

    await waitFor(() => expect(scroll).toHaveBeenCalled())
  })
})

describe('plan step', () => {
  it('allows only one plan at a time', async () => {
    const user = userEvent.setup()
    renderBuilder()
    await user.click(getStepHeader('Choose your plan'))

    const unlimited = getCard('Cam Unlimited')
    const plus = getCard('Cam Plus')
    expect(
      within(unlimited).getByRole('button', { name: 'Selected' }),
    ).toHaveAttribute('aria-pressed', 'true')

    await user.click(within(plus).getByRole('button', { name: 'Select' }))
    expect(
      within(plus).getByRole('button', { name: 'Selected' }),
    ).toBeInTheDocument()
    expect(
      within(unlimited).getByRole('button', { name: 'Select' }),
    ).toHaveAttribute('aria-pressed', 'false')
    expect(
      within(getStepHeader('Choose your plan')).getByText('1 selected'),
    ).toBeInTheDocument()

    // Pressing the chosen plan again removes it.
    await user.click(within(plus).getByRole('button', { name: 'Selected' }))
    expect(
      within(getStepHeader('Choose your plan')).getByText('0 selected'),
    ).toBeInTheDocument()
    expect(
      within(getReview()).queryByRole('region', { name: 'Plan' }),
    ).toBeNull()
  })
})

describe('variant selector', () => {
  it('keeps the active colour when it is clicked again', async () => {
    const user = userEvent.setup()
    renderBuilder()
    const card = getCard('Wyze Cam v4')
    const white = within(card).getByRole('button', { name: 'White' })

    await user.click(white)

    expect(white).toHaveAttribute('aria-pressed', 'true')
    expect(getStepper(card, 'Wyze Cam v4 (White)')).toBeInTheDocument()
  })
})

describe('review panel', () => {
  it('keeps the required hub fixed at one', () => {
    renderBuilder()
    const hub = getStepper(getReview(), 'Wyze Sense Hub')

    expect(stepperValue(hub)).toBe('1')
    expect(increase(hub)).toBeDisabled()
    expect(decrease(hub)).toBeDisabled()
  })

  it('opens and closes the checkout confirmation', async () => {
    const user = userEvent.setup()
    renderBuilder()

    await user.click(screen.getByRole('button', { name: 'Checkout' }))
    const dialog = await screen.findByRole('dialog', {
      name: 'Ready to check out',
    })
    expect(within(dialog).getByText('$209.87')).toBeInTheDocument()

    await user.click(within(dialog).getByRole('button', { name: 'Continue' }))
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  })

  it('confirms a save and lets the shopper dismiss the message', async () => {
    const user = userEvent.setup()
    renderBuilder()

    await user.click(
      screen.getByRole('button', { name: 'Save my system for later' }),
    )
    const alert = await screen.findByRole('alert')
    expect(alert).toHaveTextContent(/Your system is saved/)

    await user.click(within(alert).getByRole('button', { name: 'Close' }))
    await waitFor(() => expect(screen.queryByRole('alert')).toBeNull())
  })

  it('reports a save that the browser refuses', async () => {
    const user = userEvent.setup()
    const setItem = vi
      .spyOn(Storage.prototype, 'setItem')
      .mockImplementation(() => {
        throw new Error('QuotaExceededError')
      })
    renderBuilder()

    await user.click(
      screen.getByRole('button', { name: 'Save my system for later' }),
    )

    expect(await screen.findByRole('alert')).toHaveTextContent(
      /couldn't save your system/,
    )
    setItem.mockRestore()
  })

  it('shows an empty state and disables checkout when nothing is chosen', () => {
    const empty: Catalog = {
      ...catalog,
      steps: [
        ...catalog.steps,
        { id: 'extras', title: 'Empty step', icon: 'plan', selection: 'multiple' },
      ],
      products: catalog.products
        .filter((product) => product.id !== 'sense-hub')
        .map((product) => ({
          ...product,
          initialQuantity: 0,
          variants: product.variants?.map((variant) => ({
            ...variant,
            initialQuantity: 0,
          })),
        })),
    }
    renderBuilder(empty)
    const review = getReview()

    expect(
      within(review).getByText(/Your system is empty/),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Checkout' })).toBeDisabled()
    // Only free shipping remains, so there are no savings to show.
    expect(within(review).queryByText(/You're saving/)).toBeNull()
    expect(
      within(getStepHeader('Choose your cameras')).getByText('0 selected'),
    ).toBeInTheDocument()
  })
})
