import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const errors = []
const check = (cond, msg) => { if (!cond) errors.push(msg) }
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
const checkFiles = ['dist/index.js', 'dist/style.css']

for (const f of [...checkFiles, pkg.icon, 'README.md', 'CHANGELOG.md', 'LICENSE', 'UPSTREAM.md']) {
  check(fs.existsSync(path.join(root, f)), 'missing file: ' + f)
}
for (const f of checkFiles.filter(f => /\.js$/.test(f))) {
  const p = path.join(root, f)
  if (fs.existsSync(p)) {
    try {
      execFileSync(process.execPath, ['--check', p], { stdio: 'pipe' })
    } catch {
      errors.push('syntax failed: ' + f)
    }
    const source = fs.readFileSync(p, 'utf8')
    check(!source.includes('@yank-note/extension-kroki'), 'old extension id remains in entry')
    check(source.includes(pkg.name), 'new extension id missing in entry')
    check(!source.includes('$$t('), 'removed i18n $$t API remains in entry')
    check(!source.includes('javascript:'), 'javascript: URL must not remain in kroki entry')
    check(source.includes('proxyFetch'), 'proxyFetch request path missing in kroki entry')
  }
}
if (pkg.requirements?.premium !== true) errors.push('requirements.premium must remain true')
if (pkg.name !== '@viechang/extension-kroki') errors.push('unexpected package name')
if (pkg.version.includes('+')) errors.push('version must not contain build metadata')
if (errors.length) { console.error('verify-dist failed:', errors); process.exit(1) }
console.log('verify-dist passed: ' + pkg.name + '@' + pkg.version)
