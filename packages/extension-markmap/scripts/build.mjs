import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildWithVite } from '../../../scripts/lib-build.mjs'

const pkgRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

await buildWithVite({
  pkgRoot,
  targets: [
    {
      entry: 'src/main.ts',
      outDir: 'dist',
      formats: ['iife'],
      globalName: 'ViechangExtensionMarkmap',
      cssFileName: 'style',
    },
    {
      // 本地 highlight.js 11.13 浏览器 IIFE（window.hljs），避免 markmap-lib 在 window.hljs 缺失时拉取 jsDelivr CDN
      entry: 'scripts/highlight-entry.mjs',
      outDir: 'dist',
      formats: ['iife'],
      globalName: 'hljs',
      external: [],
      fileName: 'highlight.min.js',
      cssFileName: 'highlight-unused',
    },
  ],
})
