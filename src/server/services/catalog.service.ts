import { catalogSchema } from '@/shared/schemas/catalog.schema'
import type { Catalog } from '@/shared/types/catalog.types'
import { z } from 'zod'
import rawCatalog from '../data/catalog.json'
import { HttpError } from '../utils/http-error'

export type CatalogSource = () => unknown | Promise<unknown>
export type Logger = Pick<Console, 'error'>

export type CatalogService = { getCatalog: () => Promise<Catalog> }

export const createCatalogService = (
  source: CatalogSource = () => rawCatalog,
  logger: Logger = console,
): CatalogService => ({
  async getCatalog() {
    const result = catalogSchema.safeParse(await source())
    if (!result.success) {
      logger.error('[catalog] Catalog failed validation:\n%s', z.prettifyError(result.error))
      throw new HttpError(500, 'The product catalog is currently unavailable.')
    }
    return result.data
  },
})
