/**
 * 校验 Univer 表格扩展的构建产物。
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
const runtime = path.join(root, 'univer', 'runtime.js')

for (const file of [entry, path.join(root, 'dist', 'style.css'), runtime, path.join(root, 'univer', 'runtime.css'), path.join(root, 'icon.png'), path.join(root, 'THIRD_PARTY_NOTICES.md')]) {
  mustExist(file)
}
checkSyntax(entry)
checkSyntax(runtime)

if (fs.existsSync(entry)) {
  const source = fs.readFileSync(entry, 'utf8')
  check(!source.includes('@yank-note/extension-univer'), 'old extension id remains in dist/index.js')
  check(source.includes('@viechang/extension-univer'), 'new extension id missing in dist/index.js')
  check(source.includes('application/json') && source.includes('univer-embed-config'), 'embed config must use application/json script block (P3 strict script-src)')
  check(!source.includes('<script>window.__UNIVER_EMBED_CONFIG__'), 'executable inline config script remains in dist/index.js')
}
if (fs.existsSync(runtime)) {
  const size = fs.statSync(runtime).size
  check(size > 10 * 1024 * 1024, `univer/runtime.js unexpectedly small: ${size}`)
  const runtimeSource = fs.readFileSync(runtime, "utf8")
  check(!runtimeSource.includes("@yank-note/extension-univer"), "old extension id remains in univer/runtime.js")
  check(!/(?:add|remove)EventListener\(["']unload["']/.test(runtimeSource), "unload listener remains in univer/runtime.js")
  check(/(?:add|remove)EventListener\(["']pagehide["']/.test(runtimeSource), "pagehide listener missing in univer/runtime.js")
  check(runtimeSource.includes("univer-embed-config"), "runtime does not read univer-embed-config JSON block")
}
if (fs.existsSync(path.join(root, 'src', 'shared', 'types.ts'))) {
  const types = fs.readFileSync(path.join(root, 'src', 'shared', 'types.ts'), 'utf8')
  check(types.includes("export const UNIVER_EXTENSION_ID = '@viechang/extension-univer'"), 'src/shared/types.ts still has old extension id')
}

if (pkg.name !== '@viechang/extension-univer') errors.push(`unexpected package name: ${pkg.name}`)
if (pkg.version.includes('+')) errors.push(`version must not contain build metadata: ${pkg.version}`)

if (errors.length) {
  console.error('verify-dist failed:')
  for (const error of errors) console.error(`- ${error}`)
  process.exit(1)
}
console.log('verify-dist passed: @viechang/extension-univer@' + pkg.version)
