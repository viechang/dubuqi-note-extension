/**
 * 跨平台 Vite 构建封装（替代原 `env NODE_ENV=production vite build --mode xxx`，支持 Windows / macOS / Linux）。
 * 同时显式补齐 `npm_package_name` / `npm_package_version`，保证 vite.config.ts 的 define 与直接运行行为一致。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
const mode = process.argv[2] || 'main'

if (mode !== 'main' && mode !== 'editor') {
  console.error(`Unsupported build mode: ${mode}`)
  process.exit(1)
}

process.env.NODE_ENV = 'production'
process.env.npm_package_name = pkg.name
process.env.npm_package_version = pkg.version

const { build } = await import('vite')
await build({ mode })
