import path from 'node:path'

/** This makes sure that Real environment variables take precedence. */
const loadDotEnv = () => {
  try {
    process.loadEnvFile()
  } catch {
    // No .env file: fall back to defaults and the real environment.
  }
}

export type ServerConfig = {
  port: number
  corsOrigin: string
  clientDistDir: string
}

export const loadConfig = (): ServerConfig => {
  loadDotEnv()
  const port = Number.parseInt(process.env.PORT ?? '', 10)
  return {
    port: Number.isFinite(port) && port > 0 ? port : 4000,
    corsOrigin: process.env.CORS_ORIGIN ?? 'http://localhost:5173',
    clientDistDir: path.resolve(process.cwd(), process.env.CLIENT_DIST_DIR ?? 'dist/client'),
  }
}
