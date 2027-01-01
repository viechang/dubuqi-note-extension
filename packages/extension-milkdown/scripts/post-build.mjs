import fs from 'node:fs'
import path from 'node:path'

const dir = path.resolve("main")
if (fs.existsSync(dir)) {
  const cssFiles = fs.readdirSync(dir).filter(f => f.endsWith('.css') && f !== 'style.css')
  if (cssFiles.length === 1 && !fs.existsSync(path.join(dir, 'style.css'))) {
    fs.renameSync(path.join(dir, cssFiles[0]), path.join(dir, 'style.css'))
  }
}

// 确保 editor/ 下的外链引导脚本存在（在严格 CSP 下先于 editor/index.js 设置 iframe 内 globalThis.ctx）。
const editorDir = path.resolve('editor')
fs.mkdirSync(editorDir, { recursive: true })
fs.writeFileSync(path.join(editorDir, 'embed-boot.js'), `/**
 * Milkdown /embed/ 外部引导脚本（经典外链脚本，在严格 CSP script-src 'self' 下可加载执行）。
 * 在 editor/index.js 之前由 /embed/ 装载器顺序加载，确保 editor bundle 初始化时能读到 globalThis.ctx。
 */
(function () {
  var parentCtx = window.parent && window.parent.ctx
  if (parentCtx) {
    window.ctx = parentCtx
  }
})()
`, 'utf8')
