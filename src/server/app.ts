import { existsSync } from 'node:fs'
import path from 'node:path'
import compression from 'compression'
import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import { errorHandler, notFoundHandler } from './middleware/error-handler'
import { createApiRouter } from './routes/api.routes'
import { createCatalogService, type CatalogService } from './services/catalog.service'

export type AppOptions = {
  catalogService?: CatalogService
  corsOrigin?: string
  clientDistDir?: string
}

export const createApp = ({ catalogService = createCatalogService(), corsOrigin, clientDistDir }: AppOptions = {}) => {
  const app = express()
  app.disable('x-powered-by')
  app.use(helmet())
  app.use(cors(corsOrigin ? { origin: corsOrigin } : undefined))
  app.use(compression())
  app.use(express.json())

  app.use('/api', createApiRouter(catalogService))
  app.use('/api', notFoundHandler)

  if (clientDistDir && existsSync(clientDistDir)) {
    app.use(express.static(clientDistDir, { index: false, maxAge: '1h' }))
    app.get('/{*path}', (req, res, next) => {
      if (!req.accepts('html')) {
        next()
        return
      }
      res.sendFile(path.join(clientDistDir, 'index.html'))
    })
  }

  app.use(notFoundHandler)
  app.use(errorHandler)
  return app
}
