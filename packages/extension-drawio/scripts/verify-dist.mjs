import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const rel = p => path.relative(root, p)
const errors = []
const check = (cond, msg) => { if (!cond) errors.push(msg) }
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
const entryRel = "main/index.js"
const checkFiles = ["main/index.js","editor/index.js","editor/index.html","main/drawio-boot.js"]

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
  check(!source.includes('@yank-note/extension-drawio'), 'old extension id remains in entry')
  check(source.includes(pkg.name), 'new extension id missing in entry')
  check(!source.includes('$$t('), 'removed i18n $$t API remains in entry')
  check(source.includes('drawio-boot.js'), 'drawio-boot.js reference missing')
  check(!source.includes('viewer.diagrams.net'), 'remote viewer.diagrams.net must not remain in main')
  check(!source.includes('webSecurity:false') && !source.includes('webSecurity: false'), 'webSecurity override option must not remain')
  check(fs.existsSync(path.join(root, 'main/drawio-boot.js')), 'main/drawio-boot.js missing')
  check(fs.existsSync(path.join(root, 'drawio/src/main/webapp/js/viewer.min.js')), 'drawio webapp viewer.min.js missing')
}
if (pkg.name !== "@viechang/extension-drawio") errors.push('unexpected package name')
if (pkg.version.includes('+')) errors.push('version must not contain build metadata')
if (errors.length) { console.error('verify-dist failed:', errors); process.exit(1) }
console.log('verify-dist passed: ' + pkg.name + '@' + pkg.version)
