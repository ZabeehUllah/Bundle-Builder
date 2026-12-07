// @vitest-environment node
import type { NextFunction, Request, Response } from 'express'
import { describe, expect, it, vi } from 'vitest'
import { errorHandler } from './error-handler'

describe('errorHandler', () => {
  it('hands over to Express when the response has already started', () => {
    const res = { headersSent: true, status: vi.fn() } as unknown as Response
    const next = vi.fn() as NextFunction
    const error = new Error('late failure')

    errorHandler(error, {} as Request, res, next)

    expect(next).toHaveBeenCalledWith(error)
    expect(res.status).not.toHaveBeenCalled()
  })
})
