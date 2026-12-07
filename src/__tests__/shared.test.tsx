import { describe, expect, it, vi } from 'vitest'
import { render, renderHook, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AxiosError, type AxiosResponse } from 'axios'
import { ThemeProvider } from '@mui/material'

import { getErrorMessage } from '@/client/api/utils/error.utils'
import { httpClient } from '@/client/api/utils/http-client.utils'
import { ErrorBoundary } from '@/client/components/error-boundary/error-boundary.component'
import { ErrorState } from '@/client/components/error-state/error-state.component'
import { Eyebrow } from '@/client/components/eyebrow/eyebrow.component'
import { useBundle } from '@/client/features/bundle-builder/hooks/use-bundle/use-bundle.hook'
import { useCatalogData } from '@/client/hooks/use-catalog-data/use-catalog-data.hook'
import { formatCents } from '@/client/utils/currency.utils'
import { clampQuantity } from '@/client/utils/quantity.utils'
import { theme } from '@/client/styles/theme'

const axiosError = (code?: string, response?: Partial<AxiosResponse>) =>
  new AxiosError('failed', code, undefined, undefined, response as AxiosResponse)

describe('getErrorMessage', () => {
  it('prefers the message the API sent', () => {
    expect(
      getErrorMessage(
        axiosError(undefined, { status: 500, data: { message: 'Catalog down' } }),
      ),
    ).toBe('Catalog down')
  })

  it('explains timeouts and network failures', () => {
    expect(getErrorMessage(axiosError(AxiosError.ECONNABORTED))).toMatch(
      /timed out/,
    )
    expect(getErrorMessage(axiosError(AxiosError.ERR_NETWORK))).toMatch(
      /could not reach the server/,
    )
  })

  it('falls back to a generic message', () => {
    expect(
      getErrorMessage(axiosError(undefined, { status: 502, data: '' })),
    ).toBe('Something went wrong. Please try again.')
    expect(getErrorMessage(new Error('boom'))).toBe(
      'Something went wrong. Please try again.',
    )
  })
})

describe('httpClient', () => {
  it('targets the API base URL with a timeout', () => {
    expect(httpClient.defaults.baseURL).toBe('/api')
    expect(httpClient.defaults.timeout).toBeGreaterThan(0)
  })
})

describe('ErrorBoundary', () => {
  const Broken = () => {
    throw new Error('render failed')
  }

  it('renders children when nothing fails', () => {
    render(
      <ErrorBoundary>
        <p>All good</p>
      </ErrorBoundary>,
    )
    expect(screen.getByText('All good')).toBeInTheDocument()
  })

  it('replaces a crashed tree with a reload prompt', async () => {
    const user = userEvent.setup()
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
    const reload = vi.fn()
    vi.stubGlobal('location', { ...window.location, reload })

    render(
      <ErrorBoundary>
        <Broken />
      </ErrorBoundary>,
    )

    expect(screen.getByText(/unexpected error occurred/)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Try again' }))
    expect(reload).toHaveBeenCalledOnce()

    vi.unstubAllGlobals()
    consoleError.mockRestore()
  })
})

describe('ErrorState', () => {
  it('hides the retry button when there is nothing to retry', () => {
    render(<ErrorState message="Nope" />)
    expect(screen.getByText('Nope')).toBeInTheDocument()
    expect(screen.queryByRole('button')).toBeNull()
  })
})

describe('Eyebrow', () => {
  it('accepts a single style object or a list of them', () => {
    render(
      <ThemeProvider theme={theme}>
        <Eyebrow sx={{ mt: 1 }}>One</Eyebrow>
        <Eyebrow sx={[{ mt: 1 }, { mb: 1 }]}>Two</Eyebrow>
      </ThemeProvider>,
    )
    expect(screen.getByText('One')).toBeInTheDocument()
    expect(screen.getByText('Two')).toBeInTheDocument()
  })
})

describe('context hooks', () => {
  it('throw a clear error outside their providers', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => renderHook(() => useBundle())).toThrow(/<BundleProvider>/)
    expect(() => renderHook(() => useCatalogData())).toThrow(
      /<CatalogContext.Provider>/,
    )
    consoleError.mockRestore()
  })
})

describe('utilities', () => {
  it('formats cents as currency and reuses formatters', () => {
    expect(formatCents(20987)).toBe('$209.87')
    expect(formatCents(20987)).toBe('$209.87')
    expect(formatCents(1999, 'en-GB', 'GBP')).toBe('£19.99')
  })

  it('clamps quantities to the product limits', () => {
    const product = { minQuantity: 1, maxQuantity: 3 } as Parameters<
      typeof clampQuantity
    >[1]
    expect(clampQuantity(Number.NaN, product)).toBe(1)
    expect(clampQuantity(0, product)).toBe(1)
    expect(clampQuantity(2.9, product)).toBe(2)
    expect(clampQuantity(10, product)).toBe(3)
  })
})

describe('fetchCatalog', () => {
  it('requests the catalog endpoint and returns its body', async () => {
    const { fetchCatalog } = await import('@/client/api/catalog/catalog.endpoints')
    const controller = new AbortController()
    const get = vi
      .spyOn(httpClient, 'get')
      .mockResolvedValue({ data: { currency: 'USD' } })

    await expect(fetchCatalog(controller.signal)).resolves.toEqual({
      currency: 'USD',
    })
    expect(get).toHaveBeenCalledWith('/catalog', { signal: controller.signal })
    get.mockRestore()
  })
})
