import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const errors = []
const check = (cond, msg) => { if (!cond) errors.push(msg) }
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
const entryRel = 'dist/index.js'

for (const f of [entryRel, pkg.icon, 'README.md', 'CHANGELOG.md', 'LICENSE', 'UPSTREAM.md']) {
  check(fs.existsSync(path.join(root, f)), 'missing file: ' + f)
}
const entryPath = path.join(root, entryRel)
if (fs.existsSync(entryPath)) {
  try {
    execFileSync(process.execPath, ['--check', entryPath], { stdio: 'pipe' })
  } catch {
    errors.push('syntax failed: ' + entryRel)
  }
  const source = fs.readFileSync(entryPath, 'utf8')
  check(!source.includes('@yank-note/extension-git-push'), 'old extension id remains in entry')
  check(source.includes(pkg.name), 'new extension id missing in entry')
  check(!source.includes('$$t('), 'removed i18n $$t API remains in entry')
  check(source.includes('--dubuqi-note-run-command-cd--'), 'host CD command protocol prefix missing')
  check(!source.includes('pushd '), 'legacy pushd command string must not remain')
}
if (pkg.requirements?.terminal !== true) errors.push('requirements.terminal must remain true')
if (pkg.name !== '@viechang/extension-git-push') errors.push('unexpected package name')
if (pkg.version.includes('+')) errors.push('version must not contain build metadata')
if (errors.length) { console.error('verify-dist failed:', errors); process.exit(1) }
console.log('verify-dist passed: ' + pkg.name + '@' + pkg.version)
