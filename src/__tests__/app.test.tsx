import { afterEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ThemeProvider } from '@mui/material'

import rawCatalog from '@/server/data/catalog.json'
import { catalogSchema } from '@/shared/schemas/catalog.schema'
import App from '@/client/app/app.component'
import { fetchCatalog } from '@/client/api/catalog/catalog.endpoints'
import { theme } from '@/client/styles/theme'

vi.mock('@/client/api/catalog/catalog.endpoints', () => ({
  fetchCatalog: vi.fn(),
}))

const catalog = catalogSchema.parse(rawCatalog)
const fetchCatalogMock = vi.mocked(fetchCatalog)

const renderApp = () =>
  render(
    <ThemeProvider theme={theme}>
      <App />
    </ThemeProvider>,
  )

afterEach(() => fetchCatalogMock.mockReset())

describe('App', () => {
  it('shows a loading state, then the builder', async () => {
    fetchCatalogMock.mockResolvedValue(catalog)
    renderApp()

    expect(
      screen.getByRole('status', { name: 'Loading your bundle builder' }),
    ).toBeInTheDocument()
    expect(
      await screen.findByRole('heading', { name: 'Your security system' }),
    ).toBeInTheDocument()
    expect(fetchCatalogMock).toHaveBeenCalledWith(expect.any(AbortSignal))
  })

  it('shows the error and recovers when the shopper retries', async () => {
    const user = userEvent.setup()
    fetchCatalogMock.mockRejectedValueOnce(new Error('offline'))
    fetchCatalogMock.mockResolvedValueOnce(catalog)
    renderApp()

    expect(
      await screen.findByText("We couldn't load the bundle builder"),
    ).toBeInTheDocument()
    expect(
      screen.getByText('Something went wrong. Please try again.'),
    ).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Try again' }))

    expect(
      await screen.findByRole('heading', { name: 'Your security system' }),
    ).toBeInTheDocument()
    expect(fetchCatalogMock).toHaveBeenCalledTimes(2)
  })

  it('cancels the request and ignores its failure after unmounting', async () => {
    let signal: AbortSignal | undefined
    fetchCatalogMock.mockImplementation(
      (abortSignal) =>
        new Promise((_, reject) => {
          signal = abortSignal
          abortSignal?.addEventListener('abort', () =>
            reject(new Error('aborted')),
          )
        }),
    )
    const consoleError = vi.spyOn(console, 'error')
    const { unmount } = renderApp()

    unmount()
    await Promise.resolve()

    expect(signal?.aborted).toBe(true)
    expect(consoleError).not.toHaveBeenCalled()
    consoleError.mockRestore()
  })
})
