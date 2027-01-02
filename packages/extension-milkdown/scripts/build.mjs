import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildWithVite } from '../../../scripts/lib-build.mjs'

const pkgRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

await buildWithVite({
  pkgRoot,
  targets: [
    {
      // 主窗口插件入口（Vue 外链宿主 ctx.lib.vue）
      entry: 'src/main.ts',
      outDir: 'main',
      formats: ['iife'],
      globalName: 'ViechangExtensionMilkdownMain',
      cssFileName: 'style',
    },
    {
      // /embed/ 内的 Milkdown 编辑器 bundle：自带 Vue/Milkdown/CodeMirror/KaTeX（external: []，IIFE 单文件经典脚本）
      entry: 'src/editor.ts',
      outDir: 'editor',
      formats: ['iife'],
      globalName: 'ViechangExtensionMilkdownEditor',
      external: [],
      cssFileName: 'style',
    },
  ],
})
