import type { HealthResponse } from '@/shared/types/api.types'
import type { RequestHandler } from 'express'

export const healthController: RequestHandler = (_req, res) => {
  const body: HealthResponse = { status: 'ok' }
  res.json(body)
}
