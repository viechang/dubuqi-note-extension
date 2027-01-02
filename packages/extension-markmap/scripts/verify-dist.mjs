import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const errors = []
const check = (cond, msg) => { if (!cond) errors.push(msg) }
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
const checkFiles = ['dist/index.js']

const vendorFiles = [
  'dist/style.css',
  'dist/d3.min.js',
  'dist/markmap-lib.iife.js',
  'dist/markmap-view.js',
  'dist/markmap-toolbar.js',
  'dist/markmap-toolbar.css',
  'dist/highlight-markmap.css',
  'dist/highlight.min.js',
  'dist/markmap-ready.js',
  'dist/katex/katex.min.js',
  'dist/katex/katex.min.css',
]

for (const f of [...checkFiles, ...vendorFiles, pkg.icon, 'README.md', 'CHANGELOG.md', 'LICENSE', 'UPSTREAM.md']) {
  check(fs.existsSync(path.join(root, f)), 'missing file: ' + f)
}
check(fs.readdirSync(path.join(root, 'dist/katex/fonts')).filter(f => f.endsWith('.woff2')).length >= 15, 'katex woff2 fonts missing in dist/katex/fonts')

for (const f of ['dist/index.js', 'dist/markmap-ready.js', 'dist/highlight.min.js']) {
  const p = path.join(root, f)
  if (fs.existsSync(p)) {
    try {
      execFileSync(process.execPath, ['--check', p], { stdio: 'pipe' })
    } catch {
      errors.push('syntax failed: ' + f)
    }
  }
}

const entryPath = path.join(root, 'dist/index.js')
if (fs.existsSync(entryPath)) {
  const source = fs.readFileSync(entryPath, 'utf8')
  check(!source.includes('@yank-note/extension-markmap'), 'old extension id remains in entry')
  check(source.includes(pkg.name), 'new extension id missing in entry')
  check(!source.includes('$$t('), 'removed i18n $$t API remains in entry')
  check(!source.includes('domtoimage'), 'removed ctx.lib.domtoimage API must not be referenced')
  check(!source.includes('cdn.jsdelivr.net') && !source.includes('unpkg.com') && !source.includes('fonts.googleapis.com'), 'remote CDN asset host found in built entry')
  check(source.includes('markmap-ready.js'), 'markmap-ready.js external script reference missing')
}
check(fs.existsSync(path.join(root, 'dist/katex/katex.min.js')) &&
  fs.readFileSync(path.join(root, 'dist/katex/katex.min.js'), 'utf8').includes('renderToString'), 'local katex.min.js does not expose renderToString')
check(pkg.requirements?.premium === true, 'requirements.premium must remain true')
if (pkg.name !== '@viechang/extension-markmap') errors.push('unexpected package name')
if (pkg.version.includes('+')) errors.push('version must not contain build metadata')
if (errors.length) { console.error('verify-dist failed:', errors); process.exit(1) }
console.log('verify-dist passed: ' + pkg.name + '@' + pkg.version)
