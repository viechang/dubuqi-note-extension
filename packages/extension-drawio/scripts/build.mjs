import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildWithVite } from '../../../scripts/lib-build.mjs'

const pkgRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

await buildWithVite({
  pkgRoot,
  targets: [
    {
      // 主窗口扩展脚本：Vue 外链宿主 ctx.lib.vue
      entry: 'src/main.ts',
      outDir: 'main',
      formats: ['iife'],
      globalName: 'ViechangExtensionDrawioMain',
      cssFileName: 'style',
    },
    {
      // 编辑器 iframe 页面脚本：纯 DOM + 宿主 ctx，不依赖框架，自带全部代码（external: []）
      entry: 'src/editor.ts',
      outDir: 'editor',
      formats: ['iife'],
      globalName: 'ViechangExtensionDrawioEditor',
      external: [],
      cssFileName: 'style',
    },
  ],
})
