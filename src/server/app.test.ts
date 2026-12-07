// @vitest-environment node
import request from 'supertest'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { afterAll, describe, expect, it, vi } from 'vitest'
import { createApp } from './app'
import { createCatalogService } from './services/catalog.service'

describe('API', () => {
  it('GET /api/health returns ok', async () => {
    const response = await request(createApp()).get('/api/health')
    expect(response.status).toBe(200)
    expect(response.body).toEqual({ status: 'ok' })
  })

  it('GET /api/catalog returns the validated catalog with security headers', async () => {
    const response = await request(createApp()).get('/api/catalog')
    expect(response.status).toBe(200)
    expect(response.headers['content-type']).toMatch(/application\/json/)
    expect(response.headers['x-content-type-options']).toBe('nosniff')
    expect(response.body.currency).toBe('USD')
    expect(response.body.steps).toHaveLength(4)
    expect(response.body.products[0]).toMatchObject({ id: 'cam-v4', priceCents: 2798 })
  })

  it('returns a JSON 404 for unknown routes', async () => {
    const response = await request(createApp()).get('/api/nope')
    expect(response.status).toBe(404)
    expect(response.body).toEqual({ status: 'error', message: 'Not found: GET /api/nope' })
  })

  it('logs and returns a 500 when the catalog is invalid', async () => {
    const logger = { error: vi.fn() }
    const service = createCatalogService(() => ({ currency: 'USD', steps: 'broken' }), logger)
    const response = await request(createApp({ catalogService: service })).get('/api/catalog')
    expect(response.status).toBe(500)
    expect(response.body).toEqual({ status: 'error', message: 'The product catalog is currently unavailable.' })
    expect(logger.error).toHaveBeenCalledOnce()
  })

  it('hides unexpected error details', async () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {})
    const service = { getCatalog: () => Promise.reject(new Error('database password leaked')) }
    const response = await request(createApp({ catalogService: service })).get('/api/catalog')
    expect(response.status).toBe(500)
    expect(response.body).toEqual({ status: 'error', message: 'An unexpected error occurred.' })
    spy.mockRestore()
  })

  it('applies the configured CORS origin', async () => {
    const response = await request(createApp({ corsOrigin: 'http://localhost:5173' }))
      .get('/api/health')
      .set('Origin', 'http://localhost:5173')
    expect(response.headers['access-control-allow-origin']).toBe('http://localhost:5173')
  })
})

describe('client hosting', () => {
  const clientDistDir = mkdtempSync(path.join(tmpdir(), 'bundle-client-'))
  writeFileSync(path.join(clientDistDir, 'index.html'), '<!doctype html><title>Bundle</title>')
  afterAll(() => rmSync(clientDistDir, { recursive: true, force: true }))

  it('serves the single-page app for browser routes', async () => {
    const response = await request(createApp({ clientDistDir })).get('/some/page').set('Accept', 'text/html')
    expect(response.status).toBe(200)
    expect(response.text).toContain('<title>Bundle</title>')
  })

  it('returns a JSON 404 for non-HTML requests outside the API', async () => {
    const response = await request(createApp({ clientDistDir })).get('/missing.json').set('Accept', 'application/json')
    expect(response.status).toBe(404)
    expect(response.body.status).toBe('error')
  })

  it('reports malformed request bodies as client errors', async () => {
    const response = await request(createApp())
      .post('/api/health')
      .set('Content-Type', 'application/json')
      .send('{"broken":')
    expect(response.status).toBe(400)
    expect(response.body.status).toBe('error')
  })
})
