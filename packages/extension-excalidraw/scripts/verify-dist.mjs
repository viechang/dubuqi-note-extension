import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const errors = []
const check = (cond, msg) => { if (!cond) errors.push(msg) }
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))

const checkFiles = ['main/index.js', 'main/style.css', 'editor/index.js', 'editor/index.html', 'editor/style.css', 'editor/asset-config.js']
for (const f of [...checkFiles, pkg.icon, 'README.md', 'CHANGELOG.md', 'LICENSE', 'UPSTREAM.md']) {
  check(fs.existsSync(path.join(root, f)), 'missing file: ' + f)
}

// ESM / IIFE 语法检查统一走 stdin + --input-type=module（module 语法同时兼容 classic script），失败输出真实 stderr
for (const f of ['main/index.js', 'editor/index.js']) {
  const p = path.join(root, f)
  if (fs.existsSync(p)) {
    const res = spawnSync(process.execPath, ['--input-type=module', '--check'], { input: fs.readFileSync(p, 'utf8'), encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 })
    if (res.status !== 0) {
      errors.push('syntax failed: ' + f + ' -> ' + String(res.stderr || res.error?.message || res.status).slice(0, 500))
    }
  }
}

const editorHtml = fs.existsSync(path.join(root, 'editor/index.html')) ? fs.readFileSync(path.join(root, 'editor/index.html'), 'utf8') : ''
check(!/<script(?![^>]*\bsrc=)[^>]*>/i.test(editorHtml), 'editor/index.html must not contain inline <script>')
check(editorHtml.indexOf('asset-config.js') < editorHtml.indexOf('type="module"'), 'asset-config.js must load before module entry')

const mainPath = path.join(root, 'main/index.js')
if (fs.existsSync(mainPath)) {
  const source = fs.readFileSync(mainPath, 'utf8')
  check(!source.includes('@yank-note/extension-excalidraw'), 'old extension id remains in main entry')
  check(source.includes(pkg.name), 'new extension id missing in main entry')
  check(!source.includes('$$t('), 'removed i18n $$t API remains in main entry')
  check(source.includes('registerDocCategory'), 'doc category registration missing in main entry')
  check(source.includes('ctx.lib.vue'), 'main entry should externalize Vue to host ctx.lib.vue')
}

const editorJsPath = path.join(root, 'editor/index.js')
if (fs.existsSync(editorJsPath)) {
  const editorJs = fs.readFileSync(editorJsPath, 'utf8')
  check(!editorJs.includes('nodeRequire'), 'nodeRequire must not remain in editor')
  check(!editorJs.includes('unpkg.com/@excalidraw/excalidraw/dist/excalidraw-assets'), 'legacy unpkg font path must not remain')
  check(editorJs.includes('EXCALIDRAW_ASSET_PATH') || editorJs.includes('Excalidraw'), 'Excalidraw editor bundle looks incomplete')
}
check(fs.existsSync(path.join(root, 'editor/fonts')) && fs.readdirSync(path.join(root, 'editor/fonts')).length > 0, 'editor/fonts must be populated from local package')

if (pkg.requirements?.premium !== true) errors.push('requirements.premium must remain true')
if (pkg.name !== '@viechang/extension-excalidraw') errors.push('unexpected package name')
if (pkg.version.includes('+')) errors.push('version must not contain build metadata')
if (errors.length) { console.error('verify-dist failed:', errors); process.exit(1) }
console.log('verify-dist passed: ' + pkg.name + '@' + pkg.version)
