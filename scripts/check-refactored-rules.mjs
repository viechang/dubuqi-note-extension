/**
 * 9 个系统重构包的专项硬规范门禁（对齐主程序 P3 安全契约、any=0、i18n 断代与 UI 规范）。
 *
 * 用法：node scripts/check-refactored-rules.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

export const REFACTORED_PACKAGES = [
  'extension-background',
  'extension-drawio',
  'extension-excalidraw',
  'extension-git-push',
  'extension-kroki',
  'extension-markmap',
  'extension-milkdown',
  'extension-openai',
  'extension-snippet',
]

/** 各包统一的构建/类型/运行时公共依赖底线（必须与 npm 最新主线对齐）。 */
export const BASELINE_DEV_DEPS = {
  '@types/node': '26.6.12',
  '@vitejs/plugin-vue': '6.1.2',
  '@yank-note/runtime-api': '3.92.1',
  'markdown-it': '15.3.0',
  'typescript': '7.1.2',
  '@typescript/typescript6': '6.0.2',
  'vite': '8.4.6',
  'vue': '3.5.49',
  'vue-tsc': '3.4.5',
}

const errors = []

function stripComments (source) {
  let out = ''
  let i = 0
  let state = 'code' // code | sq | dq | tpl | line | block | regex
  while (i < source.length) {
    const ch = source[i]
    const next = source[i + 1]
    if (state === 'code') {
      if (ch === '/' && next === '/') { state = 'line'; out += '  '; i += 2; continue }
      if (ch === '/' && next === '*') { state = 'block'; out += '  '; i += 2; continue }
      if (ch === "'") state = 'sq'
      else if (ch === '"') state = 'dq'
      else if (ch === '`') state = 'tpl'
      out += ch
      i++
    } else if (state === 'line') {
      if (ch === '\n') { state = 'code'; out += '\n' } else out += ' '
      i++
    } else if (state === 'block') {
      if (ch === '*' && next === '/') { state = 'code'; out += '  '; i += 2 } else { out += ch === '\n' ? '\n' : ' '; i++ }
    } else {
      // string states: keep string content for HTML/template checks, skip escaped chars
      if (ch === '\\') { out += '  '; i += 2; continue }
      if ((state === 'sq' && ch === "'") || (state === 'dq' && ch === '"') || (state === 'tpl' && ch === '`')) state = 'code'
      out += ch
      i++
    }
  }
  return out
}

function checkFile (filePath, rel) {
  const raw = fs.readFileSync(filePath, 'utf8')
  const text = stripComments(raw)

  const anyPatterns = [
    [/\bas\s+any\b/g, 'as any'],
    [/:\s*any\b(?!\s*\.)/g, ': any'],
    [/<any>/g, '<any>'],
    [/\bany\s*\[\s*\]/g, 'any[]'],
    [/\bArray\s*<\s*any\s*>/g, 'Array<any>'],
    [/\bRecord\s*<[^>]*,\s*any\s*>/g, 'Record<..., any>'],
  ]
  for (const [re, label] of anyPatterns) {
    const m = re.exec(text)
    if (m) errors.push(`${rel}: explicit any forbidden (${label} at offset ${m.index})`)
  }

  const forbidden = [
    [/\$\$t\s*\(/, 'removed i18n.$$t call'],
    [/\bproxyRequest\b/, 'removed proxyRequest API'],
    [/\bnodeRequire\b/, 'removed nodeRequire access'],
    [/\bgetElectronRemote\b/, 'removed getElectronRemote access'],
    [/javascript\s*:/i, 'javascript: URL'],
    [/\beval\s*\(/, 'eval() call'],
    [/new\s+Function\s*\(/, 'new Function() call'],
    [/console\s*\.\s*(log|debug|info|warn|error)\s*\(/, 'raw console.* (use ctx.utils.getLogger)'],
    [/webSecurity\s*:\s*false/, 'webSecurity:false override'],
    [/backdrop-filter/, 'backdrop-filter (forbidden by UI spec R2)'],
    [/<script(?![^>]*\bsrc\s*=)[^>]*>/i, 'inline <script> in source (must use external script src or JSON data block)'],
    [/\son(?:click|load|error|input|change)\s*=/i, 'inline HTML event handler attribute'],
  ]
  const htmlCheckText = filePath.endsWith('.vue') ? text.replace(/<script[^>]*>/i, '') : text
  for (const [re, label] of forbidden) {
    const target = label.startsWith('inline <script>') || label.startsWith('inline HTML') ? htmlCheckText : text
    const m = re.exec(target)
    if (m) errors.push(`${rel}: ${label}`)
  }

  // 内嵌 Monaco/editor HTML 模板里不允许字面量 </script> 出现在 Vue SFC 字符串（先由构建期拦截）
  if (filePath.endsWith('.vue')) {
    const scriptMatch = raw.match(/<script[^>]*>([\s\S]*?)<\/script\s*>/i)
    if (scriptMatch && /<\/script>/i.test(scriptMatch[1])) {
      errors.push(`${rel}: literal </script> inside SFC script block`)
    }
  }
}

function walk (dirPath, cb) {
  if (!fs.existsSync(dirPath)) return
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    const full = path.join(dirPath, entry.name)
    if (entry.isDirectory()) {
      if (entry.name === '__tests__') continue
      walk(full, cb)
    } else if (/\.(ts|vue)$/.test(entry.name) && !entry.name.endsWith('.d.ts')) {
      cb(full)
    }
  }
}

export function runRefactoredRulesCheck () {
  errors.length = 0
  for (const dir of REFACTORED_PACKAGES) {
    const pkgDir = path.join(repoRoot, 'packages', dir)
    const pkg = JSON.parse(fs.readFileSync(path.join(pkgDir, 'package.json'), 'utf8'))
    for (const [dep, ver] of Object.entries(BASELINE_DEV_DEPS)) {
      if (pkg.devDependencies?.[dep] !== ver) {
        errors.push(`${dir}: devDependencies.${dep} must be ${ver} (got ${pkg.devDependencies?.[dep]})`)
      }
    }
    if (pkg.engines?.['yank-note'] !== '>=3.93.0') {
      errors.push(`${dir}: engines['yank-note'] must be >=3.93.0 (got ${pkg.engines?.['yank-note']})`)
    }
    if (pkg.scripts?.typecheck !== 'node ../../scripts/typecheck-package.mjs') {
      errors.push(`${dir}: scripts.typecheck must delegate to ../../scripts/typecheck-package.mjs`)
    }
    walk(path.join(pkgDir, 'src'), filePath => {
      checkFile(filePath, path.relative(repoRoot, filePath).replaceAll('\\', '/'))
    })
  }
  return errors
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const list = runRefactoredRulesCheck()
  if (list.length) {
    console.error('check-refactored-rules failed:')
    for (const e of list) console.error(`- ${e}`)
    process.exit(1)
  }
  console.log(`check-refactored-rules passed: ${REFACTORED_PACKAGES.length} packages`)
}
