/**
 * 构建 Univer 表格扩展（@viechang/extension-univer）。
 *
 * 产物写入包根：
 * - dist/index.js：Yank Note 扩展入口（iframe 壳、树节点/右键菜单、Markdown 链接渲染）
 * - dist/style.css：宿主页面里的悬浮操作条样式
 * - univer/runtime.js / runtime.css：iframe 内运行的 Univer 表格应用（含全部预设与样式）
 *
 * 用法：pnpm --filter @viechang/extension-univer build
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import esbuild from 'esbuild'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)))
const SOURCE_DIR = path.join(ROOT, 'src')
const OUTPUT_DIR = ROOT

function ensureDir (dir) {
  fs.mkdirSync(dir, { recursive: true })
}

function formatSize (bytes) {
  if (bytes >= 1024 * 1024) {
    return `${(bytes / 1024 / 1024).toFixed(2)} MB`
  }
  return `${(bytes / 1024).toFixed(1)} KB`
}

async function buildExtensionEntry () {
  const outfile = path.join(OUTPUT_DIR, 'dist', 'index.js')
  ensureDir(path.dirname(outfile))
  await esbuild.build({
    entryPoints: [path.join(SOURCE_DIR, 'index.ts')],
    outfile,
    bundle: true,
    format: 'iife',
    platform: 'browser',
    target: ['chrome120'],
    minify: true,
    legalComments: 'none',
    logLevel: 'warning',
  })
  return outfile
}

function copyExtensionStyle () {
  const outfile = path.join(OUTPUT_DIR, 'dist', 'style.css')
  ensureDir(path.dirname(outfile))
  fs.copyFileSync(path.join(SOURCE_DIR, 'style.css'), outfile)
  return outfile
}

/**
 * Electron 46 起 http(s) 页面默认停用 unload（Chromium DeprecateUnload）。
 * Univer 1.7.0 的 @univerjs/ui 关闭服务用 unload 触发 registerOnClose 回调，
 * 这里在构建期把该监听迁移到 pagehide，保证 --url-mode=dev/prod 下行为一致。
 */
function patchUniverUnloadEvents () {
  return {
    name: 'patch-univer-unload-events',
    setup (build) {
      build.onLoad({ filter: /@univerjs[\\/]ui[\\/]lib[\\/](?:es|cjs)[\\/]index\.js$/ }, (args) => {
        let contents = fs.readFileSync(args.path, 'utf8')
        const replacements = [
          ['window.addEventListener("unload", this._unloadHandler)', 'window.addEventListener("pagehide", this._unloadHandler)'],
          ['window.removeEventListener("unload", this._unloadHandler)', 'window.removeEventListener("pagehide", this._unloadHandler)'],
        ]
        let applied = 0
        for (const [from, to] of replacements) {
          if (contents.includes(from)) {
            contents = contents.split(from).join(to)
            applied++
          }
        }
        if (applied !== replacements.length) {
          throw new Error(`@univerjs/ui unload listener patch mismatch: expected ${replacements.length} replacements, got ${applied} (${args.path})`)
        }
        return { contents, loader: 'js' }
      })
    },
  }
}

async function buildRuntime () {
  const outfile = path.join(OUTPUT_DIR, 'univer', 'runtime.js')
  ensureDir(path.dirname(outfile))
  await esbuild.build({
    plugins: [patchUniverUnloadEvents()],
    entryPoints: [path.join(SOURCE_DIR, 'runtime', 'index.ts')],
    outfile,
    bundle: true,
    format: 'iife',
    platform: 'browser',
    target: ['chrome120'],
    minify: true,
    legalComments: 'none',
    logLevel: 'warning',
    define: {
      'process.env.NODE_ENV': '"production"',
    },
    loader: {
      '.ttf': 'dataurl',
      '.woff': 'dataurl',
      '.woff2': 'dataurl',
      '.eot': 'dataurl',
      '.svg': 'dataurl',
      '.png': 'dataurl',
      '.gif': 'dataurl',
    },
  })
  return {
    js: outfile,
    css: path.join(OUTPUT_DIR, 'univer', 'runtime.css'),
  }
}

async function main () {
  ensureDir(OUTPUT_DIR)
  const extension = await buildExtensionEntry()
  const style = copyExtensionStyle()
  const runtime = await buildRuntime()

  const summary = [extension, style, runtime.js, runtime.css].map(file => {
    if (!fs.existsSync(file)) {
      throw new Error(`构建产物缺失: ${file}`)
    }
    const size = fs.statSync(file).size
    return `${path.relative(ROOT, file)} (${formatSize(size)})`
  })

  process.stdout.write(`Univer 扩展构建完成:\n${summary.map(item => `- ${item}`).join('\n')}\n`)
}

main().catch(error => {
  console.error(error)
  process.exit(1)
})
