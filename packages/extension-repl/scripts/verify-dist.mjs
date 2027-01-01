/**
 * 校验 Vue Repl 扩展的构建产物与沙箱补丁。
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
const mainJs = path.join(root, 'main', 'index.js')
const editorJs = path.join(root, 'editor', 'index.js')
const files = [
  mainJs,
  editorJs,
  path.join(root, 'editor', 'index.html'),
  path.join(root, 'editor', 'applet.html'),
  path.join(root, 'editor', 'applet-bootstrap.js'),
  path.join(root, 'editor', 'runtime-data-url.js'),
  path.join(root, 'editor', 'vue.runtime.esm-browser.js'),
  path.join(root, 'editor', 'style.css'),
  path.join(root, 'editor', 'vue-project.zip'),
]
for (const file of files) mustExist(file)

for (const file of [mainJs, editorJs, path.join(root, 'editor', 'applet-bootstrap.js'), path.join(root, 'editor', 'runtime-data-url.js')]) {
  checkSyntax(file)
}

const marker = '/* Dubuqi Note Vue Repl sandbox patch */'
if (fs.existsSync(mainJs)) {
  const source = fs.readFileSync(mainJs, 'utf8')
  check(!source.includes('@yank-note/extension-repl'), 'old extension id remains in main/index.js')
  check(source.includes('@viechang/extension-repl'), 'new extension id missing in main/index.js')
  check(source.includes(marker), 'sandbox patch marker missing in main/index.js')
  check(source.includes('/* yn-repl-applet:start */'), 'applet renderer block missing in main/index.js')
  check(!source.includes('$$t('), 'removed i18n $$t API must not remain in main/index.js')
}
if (fs.existsSync(editorJs)) {
  const source = fs.readFileSync(editorJs, 'utf8')
  check(!source.includes('@yank-note/extension-repl'), 'old extension id remains in editor/index.js')
  check(source.includes('@viechang/extension-repl'), 'new extension id missing in editor/index.js')
  check(source.includes(marker), 'sandbox patch marker missing in editor/index.js')
  check(source.includes('__REPL_VUE_RUNTIME_URL__'), 'offline Vue runtime URL hook missing in editor/index.js')
  check(source.includes('Content-Security-Policy'), 'preview CSP missing in editor/index.js')
}
if (fs.existsSync(path.join(root, 'editor', 'index.html'))) {
  const html = fs.readFileSync(path.join(root, 'editor', 'index.html'), 'utf8')
  check(html.includes('runtime-data-url.js'), 'editor/index.html missing runtime-data-url.js script')
  check(html.includes('yn-toast'), 'editor/index.html missing preview toast bridge')
}
if (fs.existsSync(path.join(root, 'editor', 'applet-bootstrap.js'))) {
  const source = fs.readFileSync(path.join(root, 'editor', 'applet-bootstrap.js'), 'utf8')
  check(source.includes('yn-repl-applet'), 'applet bootstrap missing yn-repl-applet protocol')
}
if (fs.existsSync(path.join(root, 'editor', 'runtime-data-url.js'))) {
  const source = fs.readFileSync(path.join(root, 'editor', 'runtime-data-url.js'), 'utf8')
  check(source.includes('data:text/javascript;base64,'), 'runtime-data-url.js missing data URL')
}

if (pkg.name !== '@viechang/extension-repl') errors.push(`unexpected package name: ${pkg.name}`)
if (pkg.version.includes('+')) errors.push(`version must not contain build metadata: ${pkg.version}`)

if (errors.length) {
  console.error('verify-dist failed:')
  for (const error of errors) console.error(`- ${error}`)
  process.exit(1)
}
console.log('verify-dist passed: @viechang/extension-repl@' + pkg.version)
