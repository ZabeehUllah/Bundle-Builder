// @vitest-environment node
import path from 'node:path'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { loadConfig } from './env'

afterEach(() => vi.unstubAllEnvs())

describe('loadConfig', () => {
  it('reads the port, CORS origin and client directory from the environment', () => {
    vi.stubEnv('PORT', '8080')
    vi.stubEnv('CORS_ORIGIN', 'https://example.test')
    vi.stubEnv('CLIENT_DIST_DIR', 'build/web')

    expect(loadConfig()).toEqual({
      port: 8080,
      corsOrigin: 'https://example.test',
      clientDistDir: path.resolve(process.cwd(), 'build/web'),
    })
  })

  it('falls back to defaults for missing or invalid values', () => {
    vi.stubEnv('PORT', 'not-a-port')
    vi.stubEnv('CORS_ORIGIN', undefined)
    vi.stubEnv('CLIENT_DIST_DIR', undefined)

    expect(loadConfig()).toEqual({
      port: 4000,
      corsOrigin: 'http://localhost:5173',
      clientDistDir: path.resolve(process.cwd(), 'dist/client'),
    })
  })

  it('carries on when there is no .env file', () => {
    vi.spyOn(process, 'loadEnvFile').mockImplementation(() => {
      throw new Error('ENOENT')
    })
    vi.stubEnv('PORT', '0')

    expect(loadConfig().port).toBe(4000)
  })
})
