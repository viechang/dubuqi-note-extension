import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildWithVite } from '../../../scripts/lib-build.mjs'

const pkgRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

await buildWithVite({
  pkgRoot,
  targets: [{
    entry: 'src/main.ts',
    outDir: 'dist',
    formats: ['iife'],
    globalName: 'ViechangExtensionSnippet',
    cssFileName: 'style',
  }],
})
