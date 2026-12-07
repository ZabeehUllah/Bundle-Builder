import type { ApiErrorBody } from '@/shared/types/api.types'
import type { ErrorRequestHandler, RequestHandler } from 'express'
import { HttpError } from '../utils/http-error'

export const notFoundHandler: RequestHandler = (req, res) => {
  const body: ApiErrorBody = { status: 'error', message: `Not found: ${req.method} ${req.originalUrl}` }
  res.status(404).json(body)
}

export const errorHandler: ErrorRequestHandler = (error, _req, res, next) => {
  if (res.headersSent) {
    next(error)
    return
  }
  // Body-parser and similar middleware attach an HTTP status to their errors.
  const status =
    error instanceof HttpError
      ? error.statusCode
      : typeof error?.status === 'number' && error.status >= 400 && error.status < 500
        ? error.status
        : 500
  if (status >= 500 && !(error instanceof HttpError)) console.error('[server] Unhandled error:', error)
  const message =
    error instanceof HttpError || status < 500 ? String(error.message) : 'An unexpected error occurred.'
  const body: ApiErrorBody = { status: 'error', message }
  res.status(status).json(body)
}
