/**
 * 校验 Spell Checker 扩展的构建产物。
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

mustExist(entry)
mustExist(path.join(root, 'dist', 'dictionaries', 'en', 'index.aff'))
mustExist(path.join(root, 'dist', 'dictionaries', 'en', 'index.dic'))
const assetsDir = path.join(root, 'dist', 'assets')
mustExist(assetsDir)
if (fs.existsSync(assetsDir)) {
  const workers = fs.readdirSync(assetsDir).filter((name) => /^worker\..*\.js$/.test(name))
  check(workers.length > 0, 'missing dist/assets/worker.*.js')
  for (const worker of workers) checkSyntax(path.join(assetsDir, worker))
}

checkSyntax(entry)

if (fs.existsSync(entry)) {
  const source = fs.readFileSync(entry, 'utf8')
  check(!source.includes('@yank-note/extension-spellchecker'), 'old extension id remains in dist/index.js')
  check(source.includes('@viechang/extension-spellchecker'), 'new extension id missing in dist/index.js')
  check(!source.includes('api.rpc'), 'api.rpc remains in dist/index.js')
  check(source.includes('getUserDataPath'), 'bridge getUserDataPath call missing in dist/index.js')
  check(!source.includes('$$t('), 'removed i18n $$t API must not remain in dist/index.js')
  check(!source.includes('javascript:'), 'javascript: URL must not remain in spellchecker entry')
}

if (pkg.name !== '@viechang/extension-spellchecker') errors.push(`unexpected package name: ${pkg.name}`)
if (pkg.version.includes('+')) errors.push(`version must not contain build metadata: ${pkg.version}`)

if (errors.length) {
  console.error('verify-dist failed:')
  for (const error of errors) console.error(`- ${error}`)
  process.exit(1)
}
console.log('verify-dist passed: @viechang/extension-spellchecker@' + pkg.version)
