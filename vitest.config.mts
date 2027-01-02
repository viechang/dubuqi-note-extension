import './scripts/ts6-hook.cjs'
import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const rootDir = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  plugins: [vue()],
  define: {
    __EXTENSION_ID__: JSON.stringify('@viechang/extension-test'),
    __EXTENSION_VERSION__: JSON.stringify('0.0.0'),
  },
  test: {
    environment: 'happy-dom',
    globals: true,
    include: ['packages/*/src/__tests__/**/*.test.ts'],
    pool: 'forks',
    execArgv: ['-r', path.resolve(rootDir, 'scripts/ts6-hook.cjs')],
    testTimeout: 15000,
  },
})
