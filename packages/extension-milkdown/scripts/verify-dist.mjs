import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const errors = []
const check = (cond, msg) => { if (!cond) errors.push(msg) }
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
const checkFiles = ['main/index.js', 'main/style.css', 'editor/index.js', 'editor/style.css']

for (const f of [...checkFiles, pkg.icon, 'README.md', 'CHANGELOG.md', 'LICENSE', 'UPSTREAM.md']) {
  check(fs.existsSync(path.join(root, f)), 'missing file: ' + f)
}
for (const f of ['main/index.js', 'editor/index.js']) {
  const p = path.join(root, f)
  if (fs.existsSync(p)) {
    const res = spawnSync(process.execPath, ['--input-type=module', '--check'], { input: fs.readFileSync(p, 'utf8'), encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })
    if (res.status !== 0) {
      errors.push('syntax failed: ' + f + ' -> ' + String(res.stderr || '').slice(0, 500))
    }
  }
}
const mainPath = path.join(root, 'main/index.js')
if (fs.existsSync(mainPath)) {
  const source = fs.readFileSync(mainPath, 'utf8')
  check(!source.includes('@yank-note/extension-milkdown'), 'old extension id remains in milkdown main')
  check(source.includes(pkg.name), 'new extension id missing in milkdown main')
  check(!source.includes('$$t('), 'removed i18n $$t API remains in milkdown main')
  check(!source.includes('javascript:'), 'javascript: URL must not remain in milkdown main')
  check(!source.includes('embed-boot.js'), 'legacy embed-boot.js bridge should not be needed anymore')
  check(source.includes('getIsDirty'), 'milkdown custom editor must implement getIsDirty for host save guard')
  check(source.includes('ctx.lib.vue'), 'main entry must externalize Vue to host ctx.lib.vue')
}
const editorJsPath = path.join(root, 'editor/index.js')
if (fs.existsSync(editorJsPath)) {
  const editorJs = fs.readFileSync(editorJsPath, 'utf8')
  check(editorJs.length > 300_000, 'milkdown editor bundle too small — did Milkdown v8 get bundled from source?')
  check(editorJs.includes('ProseMirror'), 'ProseMirror not found in editor bundle')
  check(editorJs.includes('renderToString') || editorJs.includes('katex'), 'KaTeX math rendering missing in editor bundle')
  check(!editorJs.includes('nodeRequire'), 'nodeRequire must not remain in editor bundle')
  check(!editorJs.includes('fonts.googleapis.com') && !editorJs.includes('cdn.jsdelivr.net'), 'remote font/CDN URL found in editor bundle')
}
const editorCssPath = path.join(root, 'editor/style.css')
if (fs.existsSync(editorCssPath)) {
  const css = fs.readFileSync(editorCssPath, 'utf8')
  check(css.length > 20_000, 'editor/style.css too small — theme/katex css not bundled?')
  check(css.includes('.katex'), 'katex css not bundled in editor/style.css')
  const assetsDir = path.join(root, 'editor', 'assets')
  if (fs.existsSync(assetsDir)) {
    const woff2 = fs.readdirSync(assetsDir).filter(f => f.endsWith('.woff2'))
    check(woff2.length > 0, 'katex woff2 fonts not emitted to editor/assets')
  } else {
    check(css.includes('data:'), 'no local font assets dir and no inline fonts in css')
  }
}
if (pkg.requirements?.premium !== true) errors.push('requirements.premium must remain true')
if (pkg.name !== '@viechang/extension-milkdown') errors.push('unexpected package name')
if (pkg.version.includes('+')) errors.push('version must not contain build metadata')
if (errors.length) { console.error('verify-dist failed:', errors); process.exit(1) }
console.log('verify-dist passed: ' + pkg.name + '@' + pkg.version)
