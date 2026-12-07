import type { RequestHandler } from 'express'
import type { CatalogService } from '../services/catalog.service'

export const createCatalogController =
  (service: CatalogService): RequestHandler =>
  async (_req, res) => {
    res.json(await service.getCatalog())
  }
