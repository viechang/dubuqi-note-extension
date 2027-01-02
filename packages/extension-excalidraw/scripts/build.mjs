import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildWithVite } from '../../../scripts/lib-build.mjs'

const pkgRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

await buildWithVite({
  pkgRoot,
  targets: [
    {
      // 主窗口扩展入口（Vue 外链宿主 ctx.lib.vue）
      entry: 'src/main.ts',
      outDir: 'main',
      formats: ['iife'],
      globalName: 'ViechangExtensionExcalidrawMain',
      cssFileName: 'style',
    },
    {
      // Excalidraw 编辑器子页面：ESM 输出以支持 locale/chunk 动态 import 与同源分包加载，React/Excalidraw 全部打包进自身产物
      entry: 'src/editor.ts',
      outDir: 'editor',
      formats: ['es'],
      globalName: 'ViechangExtensionExcalidrawEditor',
      external: [],
      cssFileName: 'style',
      chunkFileNames: 'chunks/[name].js',
    },
  ],
})
