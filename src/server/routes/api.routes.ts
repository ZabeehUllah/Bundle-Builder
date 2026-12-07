import { API_ROUTES } from '@/shared/constants/api.constants'
import { Router } from 'express'
import { createCatalogController } from '../controllers/catalog.controller'
import { healthController } from '../controllers/health.controller'
import type { CatalogService } from '../services/catalog.service'

export const createApiRouter = (catalogService: CatalogService) => {
  const router = Router()
  router.get(API_ROUTES.health, healthController)
  router.get(API_ROUTES.catalog, createCatalogController(catalogService))
  return router
}
