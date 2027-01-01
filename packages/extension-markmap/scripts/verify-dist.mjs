import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const rel = p => path.relative(root, p)
const errors = []
const check = (cond, msg) => { if (!cond) errors.push(msg) }
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
const entryRel = "dist/index.js"
const checkFiles = ["dist/index.js"]

for (const f of [...checkFiles, pkg.icon, 'README.md', 'CHANGELOG.md', 'LICENSE', 'UPSTREAM.md']) {
  check(fs.existsSync(path.join(root, f)), 'missing file: ' + f)
}
for (const f of checkFiles.filter(f => /\.js$/.test(f))) {
  if (fs.existsSync(path.join(root, f))) {
    try { execFileSync(process.execPath, ['--check', path.join(root, f)], { stdio: 'pipe' }) } catch (e) { errors.push('syntax failed: ' + f) }
  }
}
const entryPath = path.join(root, entryRel)
if (fs.existsSync(entryPath)) {
  const source = fs.readFileSync(entryPath, 'utf8')
  check(!source.includes('@yank-note/extension-markmap'), 'old extension id remains in entry')
  check(source.includes(pkg.name), 'new extension id missing in entry')
  check(!source.includes('$$t('), 'removed i18n $$t API remains in entry')
  for (const v of ['d3.min.js', 'markmap-lib.iife.js', 'markmap-view.js', 'markmap-toolbar.js', 'markmap-toolbar.css']) check(fs.existsSync(path.join(root, 'dist', v)), 'missing vendor asset: ' + v)
}
if (pkg.name !== "@viechang/extension-markmap") errors.push('unexpected package name')
if (pkg.version.includes('+')) errors.push('version must not contain build metadata')
if (errors.length) { console.error('verify-dist failed:', errors); process.exit(1) }
console.log('verify-dist passed: ' + pkg.name + '@' + pkg.version)
