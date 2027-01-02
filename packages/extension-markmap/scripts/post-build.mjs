import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const distDir = path.join(root, 'dist')
const nm = (...parts) => path.join(root, 'node_modules', ...parts)

fs.mkdirSync(distDir, { recursive: true })

// 1. 统一输出 style.css（扩展主入口 CSS）
const cssFiles = fs.readdirSync(distDir).filter(f => f.endsWith('.css') && f !== 'style.css' && f !== 'markmap-toolbar.css' && f !== 'highlight-markmap.css')
if (cssFiles.length === 1 && !fs.existsSync(path.join(distDir, 'style.css'))) {
  fs.renameSync(path.join(distDir, cssFiles[0]), path.join(distDir, 'style.css'))
}

// 2. 从 node_modules 官方 npm 包复制浏览器产物（版本由 package.json / pnpm-lock.yaml 精确锁定）
const copies = [
  [nm('d3', 'dist', 'd3.min.js'), path.join(distDir, 'd3.min.js')],
  [nm('markmap-view', 'dist', 'browser', 'index.js'), path.join(distDir, 'markmap-view.js')],
  [nm('markmap-lib', 'dist', 'browser', 'index.iife.js'), path.join(distDir, 'markmap-lib.iife.js')],
  [nm('markmap-toolbar', 'dist', 'index.js'), path.join(distDir, 'markmap-toolbar.js')],
  [nm('markmap-toolbar', 'dist', 'style.css'), path.join(distDir, 'markmap-toolbar.css')],
  [nm('katex', 'dist', 'katex.min.js'), path.join(distDir, 'katex', 'katex.min.js')],
  [nm('katex', 'dist', 'katex.min.css'), path.join(distDir, 'katex', 'katex.min.css')],
]

for (const [src, dest] of copies) {
  if (!fs.existsSync(src)) throw new Error('Missing vendor file from node_modules: ' + src)
  fs.mkdirSync(path.dirname(dest), { recursive: true })
  fs.copyFileSync(src, dest)
}

// 3. 只复制 KaTeX woff2 字体（现代 Chromium 只请求 woff2；CSS 中相对 fonts/ 路径与 dist/katex/fonts/ 对应）
const katexFontsSrc = nm('katex', 'dist', 'fonts')
const katexFontsDest = path.join(distDir, 'katex', 'fonts')
fs.mkdirSync(katexFontsDest, { recursive: true })
for (const f of fs.readdirSync(katexFontsSrc).filter(f => f.endsWith('.woff2'))) {
  fs.copyFileSync(path.join(katexFontsSrc, f), path.join(katexFontsDest, f))
}

// 4. 本地 highlight.js 亮色/暗色主题合并为一份 CSS（无外链 CDN）
const hljsStyles = nm('highlight.js', 'styles')
const lightCss = fs.readFileSync(path.join(hljsStyles, 'github.min.css'), 'utf8')
const darkCss = fs.readFileSync(path.join(hljsStyles, 'github-dark.min.css'), 'utf8')

function scopeCss (css, prefix) {
  const cleaned = css.replace(/\/\*[\s\S]*?\*\//g, '').trim()
  const out = []
  for (const block of cleaned.split('}')) {
    const t = block.trim()
    if (!t) continue
    const b = t.indexOf('{')
    if (b < 0) continue
    const sel = t.slice(0, b).trim()
    const body = t.slice(b + 1).trim()
    if (!sel || !body) continue
    if (!prefix || sel.startsWith('@')) out.push(`${sel} { ${body} }`)
    else out.push(sel.split(',').map(s => `${prefix} ${s.trim()}`).join(', ') + ` { ${body} }`)
  }
  return out.join('\n') + '\n'
}

fs.writeFileSync(
  path.join(distDir, 'highlight-markmap.css'),
  scopeCss(lightCss, '') + '\n' + scopeCss(darkCss, 'html[app-theme="dark"]'),
  'utf8',
)

// 5. 外链就绪信号脚本（在 d3/markmap/katex/lib/toolbar 全部按序执行完毕后由装载器最后执行）
fs.writeFileSync(path.join(distDir, 'markmap-ready.js'), [
  '/* Local external ready signal (classic script, CSP script-src self compliant). */',
  '(function () {',
  '  window.__markmapReady = true;',
  "  window.dispatchEvent(new CustomEvent('markmap-ready'));",
  '})();',
  '',
].join('\n'), 'utf8')

console.log('markmap post-build: local vendor scripts, katex fonts/css, highlight css and markmap-ready.js prepared')
