/**
 * 基于 Vite 8（Rolldown）+ TypeScript 6 兼容钩子的扩展构建封装。
 *
 * 必须先于任何 vite / @vitejs/plugin-vue / @vue/compiler-sfc 导入执行 ts6-hook：
 * 因此本模块顶层通过 createRequire 同步 require('./ts6-hook.cjs')，随后再动态 import vite。
 */
import { createRequire } from 'node:module'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const requireFromHere = createRequire(import.meta.url)
requireFromHere('./ts6-hook.cjs')

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

/**
 * @param {object} options
 * @param {string} options.pkgRoot 包根目录绝对路径
 * @param {Array<{
 *   entry: string,
 *   outDir: string,
 *   formats: string[],
 *   globalName: string,
 *   fileName?: string,
 *   cssFileName?: string,
 *   external?: string[],
 *   globals?: Record<string, string>,
 *   inlineDynamicImports?: boolean,
 *   chunkFileNames?: string,
 *   assetsDir?: string
 * }>} options.targets 构建目标列表（主入口通常 external=YN_LIBS，独立 editor 页必须自带依赖、external=[]）
 * @param {Record<string, string>} [options.extraDefine]
 */
export async function buildWithVite ({ pkgRoot, targets, extraDefine = {} }) {
  const pkg = JSON.parse(fs.readFileSync(path.join(pkgRoot, 'package.json'), 'utf8'))
  const requireFromPkg = createRequire(path.join(pkgRoot, 'package.json'))

  const viteEntry = requireFromPkg.resolve('vite')
  const vuePluginEntry = requireFromPkg.resolve('@vitejs/plugin-vue')
  const runtimeApiPkg = requireFromPkg.resolve('@yank-note/runtime-api')

  const { build } = await import(pathToFileURL(viteEntry).href)
  const { default: vue } = await import(pathToFileURL(vuePluginEntry).href)
  const { YN_LIBS } = requireFromPkg(runtimeApiPkg)

  for (const target of targets) {
    const outDir = path.resolve(pkgRoot, target.outDir)
    const isIife = target.formats.includes('iife')

    await build({
      configFile: false,
      root: pkgRoot,
      mode: 'production',
      logLevel: 'info',
      plugins: [vue()],
      define: {
        __EXTENSION_VERSION__: JSON.stringify(pkg.version),
        __EXTENSION_ID__: JSON.stringify(pkg.name),
        'process.env.NODE_ENV': JSON.stringify('production'),
        ...extraDefine,
      },
      resolve: {
        alias: [
          { find: /^@\//, replacement: path.resolve(pkgRoot, 'src') + '/' },
        ],
      },
      build: {
        target: 'es2022',
        outDir,
        // 采用固定文件名覆盖写入而非清空目录：增量/重复构建幂等，不触发宿主批量删除保护，也不会残留旧哈希文件。
        emptyOutDir: false,
        minify: 'oxc',
        cssCodeSplit: false,
        sourcemap: false,
        reportCompressedSize: false,
        assetsDir: target.assetsDir || 'assets',
        lib: {
          entry: path.resolve(pkgRoot, target.entry),
          formats: target.formats,
          name: target.globalName,
          fileName: () => target.fileName || 'index.js',
          cssFileName: target.cssFileName || 'style',
        },
        rolldownOptions: {
          // 主窗口入口默认外链宿主共享库（vue -> ctx.lib.vue，保证与宿主同一个 Vue 实例）；
          // 独立 editor 页目标必须显式传 external: [] 把 React/Vue 等打包进自身产物。
          external: target.external !== undefined ? target.external : Object.keys(YN_LIBS),
          output: {
            ...(isIife
              ? {
                  globals: { ...(target.globals || YN_LIBS) },
                }
              : {}),
            chunkFileNames: target.chunkFileNames || 'chunks/[name].js',
            assetFileNames: (assetInfo) =>
              (assetInfo.name || '').endsWith('.css') ? 'style.css' : 'assets/[name][extname]',
          },
        },
      },
    })
  }
}

export const repoRootDir = repoRoot
