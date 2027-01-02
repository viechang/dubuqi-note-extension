import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const errors = []
const check = (cond, msg) => { if (!cond) errors.push(msg) }
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
const checkFiles = ['main/index.js', 'main/style.css', 'main/drawio-boot.js', 'editor/index.js', 'editor/index.html']

for (const f of [...checkFiles, pkg.icon, 'README.md', 'CHANGELOG.md', 'LICENSE', 'UPSTREAM.md']) {
  check(fs.existsSync(path.join(root, f)), 'missing file: ' + f)
}
for (const f of checkFiles.filter(f => f.endsWith('.js'))) {
  const p = path.join(root, f)
  if (fs.existsSync(p)) {
    try {
      execFileSync(process.execPath, ['--check', p], { stdio: 'pipe' })
    } catch {
      errors.push('syntax failed: ' + f)
    }
  }
}

const editorHtml = fs.existsSync(path.join(root, 'editor/index.html')) ? fs.readFileSync(path.join(root, 'editor/index.html'), 'utf8') : ''
check(!/<script(?![^>]*\bsrc=)[^>]*>/i.test(editorHtml), 'editor/index.html must not contain inline <script>')

const mainEntry = path.join(root, 'main/index.js')
if (fs.existsSync(mainEntry)) {
  const source = fs.readFileSync(mainEntry, 'utf8')
  check(!source.includes('@yank-note/extension-drawio'), 'old extension id remains in main entry')
  check(source.includes(pkg.name), 'new extension id missing in main entry')
  check(!source.includes('$$t('), 'removed i18n $$t API remains in main entry')
  check(source.includes('drawio-boot.js'), 'drawio-boot.js reference missing')
  check(!source.includes('viewer.diagrams.net'), 'remote viewer.diagrams.net must not remain in main')
  check(!source.includes('webSecurity:false') && !source.includes('webSecurity: false'), 'webSecurity override must not remain')
  check(!source.includes('nodeRequire'), 'nodeRequire must not remain')
  check(source.includes('registerDocCategory'), 'doc category registration missing')
}

const editorEntry = path.join(root, 'editor/index.js')
if (fs.existsSync(editorEntry)) {
  const editorJs = fs.readFileSync(editorEntry, 'utf8')
  check(!editorJs.includes('convert.diagrams.net'), 'remote convert.diagrams.net EXPORT_URL must not be forced')
  check(!editorJs.includes('nodeRequire'), 'nodeRequire must not remain in editor')
  check(editorJs.includes('postMessage'), 'drawio message protocol missing in editor')
}

const webappDir = path.join(root, 'webapp')
for (const rel of ['index.html', 'js/viewer.min.js', 'js/app.min.js', 'math4/es5/drawio-mathjax.min.js', 'styles/default.xml']) {
  check(fs.existsSync(path.join(webappDir, rel)), 'webapp asset missing (run prepare-assets.mjs): webapp/' + rel)
}

if (pkg.name !== '@viechang/extension-drawio') errors.push('unexpected package name')
if (!pkg.files.includes('webapp')) errors.push('package.json files must include webapp')
if (pkg.files.includes('drawio')) errors.push('package.json files should use webapp instead of legacy drawio dir')
if (pkg.version.includes('+')) errors.push('version must not contain build metadata')
if (errors.length) { console.error('verify-dist failed:', errors); process.exit(1) }
console.log('verify-dist passed: ' + pkg.name + '@' + pkg.version)
