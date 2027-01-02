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
const entryPath = path.join(root, 'dist/index.js')
if (fs.existsSync(entryPath)) {
  try {
    execFileSync(process.execPath, ['--check', entryPath], { stdio: 'pipe' })
  } catch {
    errors.push('syntax failed: dist/index.js')
  }
  const source = fs.readFileSync(entryPath, 'utf8')
  check(!source.includes('@yank-note/extension-openai'), 'old extension id remains in entry')
  check(source.includes(pkg.name), 'new extension id missing in entry')
  check(!source.includes('$$t('), 'removed i18n $$t API remains in entry')
  check(!source.includes('proxyRequest'), 'legacy proxyRequest must not remain in openai entry')
  check(source.includes('proxyFetch'), 'proxyFetch missing in openai entry')
  check(source.includes('text/event-stream') || source.includes('sse:'), 'SSE stream mode missing in openai entry')
  check(!source.includes('plugin.editor-openai.api-token'), 'protected settings key plugin.editor-openai.api-token must not remain')
  check(!source.includes('/edits'), 'retired /edits endpoint must not remain')
  check(source.includes('ctx.lib.vue'), 'Vue external must map to host ctx.lib.vue')
}
if (pkg.requirements?.premium !== true) errors.push('requirements.premium must remain true')
if (pkg.name !== '@viechang/extension-openai') errors.push('unexpected package name')
if (pkg.version.includes('+')) errors.push('version must not contain build metadata')
if (errors.length) { console.error('verify-dist failed:', errors); process.exit(1) }
console.log('verify-dist passed: ' + pkg.name + '@' + pkg.version)
