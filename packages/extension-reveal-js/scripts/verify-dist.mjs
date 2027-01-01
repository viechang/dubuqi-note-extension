/**
 * 校验 Reveal.js 扩展的构建产物与 Dubuqi 改动。
 */
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const rel = (p) => path.relative(root, p)
const errors = []

function check (condition, message) {
  if (!condition) errors.push(message)
}

function mustExist (p) {
  check(fs.existsSync(p), `missing file: ${rel(p)}`)
}

function checkSyntax (p) {
  if (!fs.existsSync(p)) return
  try {
    execFileSync(process.execPath, ['--check', p], { stdio: 'pipe' })
  } catch (error) {
    errors.push(`syntax check failed: ${rel(p)}: ${String(error.stderr || error.message).trim()}`)
  }
}

const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
const entry = path.join(root, 'dist', 'index.js')

for (const file of [
  entry,
  path.join(root, 'dist', 'style.css'),
  path.join(root, 'dist', 'reveal.js'),
  path.join(root, 'dist', 'reveal.css'),
  path.join(root, 'dist', 'reset.css'),
  path.join(root, 'dist', 'theme', 'black.css'),
  path.join(root, 'dist', 'plugin', 'highlight.js'),
  path.join(root, 'dist', 'plugin', 'math.js'),
  path.join(root, 'dist', 'plugin', 'highlight', 'monokai.css'),
]) {
  mustExist(file)
}
checkSyntax(entry)

if (fs.existsSync(entry)) {
  const source = fs.readFileSync(entry, 'utf8')
  check(!source.includes('@yank-note/extension-reveal-js'), 'old extension id remains in dist/index.js')
  check(source.includes('@viechang/extension-reveal-js'), 'new extension id missing in dist/index.js')
  check(source.includes('reveal-dubuqi-default-style'), 'default style missing in dist/index.js')
  check(source.includes('autoSplitLevel'), 'auto split option missing in dist/index.js')
  check(source.includes('autoFit'), 'auto fit option missing in dist/index.js')
  check(source.includes('center:!1') || source.includes('center: false') || source.includes('center:!0===!1'), 'default center:false missing in dist/index.js')
  check(source.includes('dist/plugin/highlight.js'), 'reveal.js 6 highlight plugin path missing in dist/index.js')
  check(!source.includes('dist/plugin/math.js'), 'reveal math plugin (CDN loader) must not be referenced in dist/index.js')
  check(!source.includes('initReveal'), 'inline initReveal bootstrap must not remain in dist/index.js')
}

if (fs.existsSync(path.join(root, 'dist', 'reveal.js'))) {
  const reveal = fs.readFileSync(path.join(root, 'dist', 'reveal.js'), 'utf8')
  check(reveal.includes('6.0.2') || reveal.length > 100000, 'dist/reveal.js does not look like reveal.js 6.0.2')
}

if (pkg.name !== '@viechang/extension-reveal-js') errors.push(`unexpected package name: ${pkg.name}`)
if (pkg.version.includes('+')) errors.push(`version must not contain build metadata: ${pkg.version}`)

if (errors.length) {
  console.error('verify-dist failed:')
  for (const error of errors) console.error(`- ${error}`)
  process.exit(1)
}
console.log('verify-dist passed: @viechang/extension-reveal-js@' + pkg.version)
