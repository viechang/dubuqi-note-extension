/**
 * 将统一的 `src/host.ts`（宿主接口门面）、`tsconfig.json` 与 `src/env.d.ts` 同步到 9 个系统重构包。
 *
 * 用法：node scripts/sync-host-baseline.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { REFACTORED_PACKAGES } from './check-refactored-rules.mjs'

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const templateDir = path.join(repoRoot, 'scripts', 'templates')
const hostSource = fs.readFileSync(path.join(templateDir, 'host.ts'), 'utf8')

const tsconfig = {
  compilerOptions: {
    target: 'ESNext',
    module: 'ESNext',
    moduleResolution: 'bundler',
    strict: true,
    noImplicitAny: true,
    noFallthroughCasesInSwitch: true,
    jsx: 'preserve',
    jsxImportSource: 'vue',
    esModuleInterop: true,
    allowSyntheticDefaultImports: true,
    skipLibCheck: true,
    resolveJsonModule: true,
    isolatedModules: true,
    lib: ['ESNext', 'DOM', 'DOM.Iterable'],
    paths: {
      '@/*': ['./src/*'],
    },
  },
  include: ['src/**/*.ts', 'src/**/*.d.ts', 'src/**/*.vue'],
  exclude: ['node_modules', 'dist', 'main', 'editor', 'webapp', 'src/**/__tests__/**'],
}

const envDts = `/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent
  export default component
}

declare const __EXTENSION_ID__: string
declare const __EXTENSION_VERSION__: string
`

for (const dir of REFACTORED_PACKAGES) {
  const pkgDir = path.join(repoRoot, 'packages', dir)
  const srcDir = path.join(pkgDir, 'src')
  fs.mkdirSync(srcDir, { recursive: true })
  fs.writeFileSync(path.join(srcDir, 'host.ts'), hostSource, 'utf8')
  fs.writeFileSync(path.join(pkgDir, 'tsconfig.json'), JSON.stringify(tsconfig, null, 2) + '\n', 'utf8')
  fs.writeFileSync(path.join(srcDir, 'env.d.ts'), envDts, 'utf8')
}

console.log(`sync-host-baseline done: ${REFACTORED_PACKAGES.length} packages`)
