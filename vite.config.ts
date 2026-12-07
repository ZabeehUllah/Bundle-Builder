import { defineConfig as defineViteConfig, loadEnv, mergeConfig } from 'vite'
import { defineConfig as defineVitestConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import path from 'node:path'

const DEFAULT_VITE_PORT = 5173
const DEFAULT_API_PROXY_TARGET = 'http://localhost:4000'
const CLIENT_OUT_DIR = 'dist/client'

const viteConfig = defineViteConfig(({ mode, isSsrBuild }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react()],
    server: {
      port: Number(env.VITE_PORT) || DEFAULT_VITE_PORT,
      proxy: {
        '/api': {
          target: env.VITE_API_PROXY_TARGET || DEFAULT_API_PROXY_TARGET,
          changeOrigin: true,
        },
      },
    },
    build: {
      outDir: CLIENT_OUT_DIR,
      copyPublicDir: !isSsrBuild,
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              {
                name: 'react',
                test: /[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/,
              },
              {
                name: 'mui',
                test: /[\\/]node_modules[\\/](@mui|@emotion)[\\/]/,
              },
              { name: 'vendor', test: /[\\/]node_modules[\\/]/ },
            ],
          },
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, 'src'),
      },
    },
  }
})

const vitestConfig = defineVitestConfig({
  test: {
    globals: true,
    css: false,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      // Measure every source file, not only the ones the tests happen to import.
      include: ['src/**/*.{ts,tsx}'],
      exclude: [
        'src/**/__tests__/**',
        'src/**/*.test.{ts,tsx}',
        'src/setup-tests.ts',
        'src/vite-env.d.ts',
        // Process entry points: they only wire up and start the app.
        'src/main.tsx',
        'src/server/index.ts',
        // Type-only modules compile to nothing.
        'src/**/*.types.ts',
      ],
      thresholds: {
        statements: 90,
        branches: 90,
        functions: 90,
        lines: 90,
      },
    },
    projects: [
      {
        extends: true,
        test: {
          name: 'client',
          environment: 'jsdom',
          include: [
            'src/__tests__/**/*.{test,spec}.{ts,tsx}',
            'src/client/**/*.{test,spec}.{ts,tsx}',
          ],
          setupFiles: './src/setup-tests.ts',
        },
      },
      {
        extends: true,
        test: {
          name: 'server',
          environment: 'node',
          include: [
            'src/server/**/*.{test,spec}.{ts,tsx}',
            'src/shared/**/*.{test,spec}.{ts,tsx}',
          ],
        },
      },
    ],
  },
})

export default defineViteConfig((config) =>
  mergeConfig(viteConfig(config), vitestConfig),
)
