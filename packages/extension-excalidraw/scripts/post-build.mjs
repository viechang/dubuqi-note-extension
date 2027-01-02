import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const nm = (...parts) => path.join(root, 'node_modules', ...parts)

for (const dirName of ['main', 'editor']) {
  const dir = path.join(root, dirName)
  fs.mkdirSync(dir, { recursive: true })
  const cssFiles = fs.readdirSync(dir).filter(f => f.endsWith('.css') && f !== 'style.css')
  // editor 下可能有 excalidraw css 合并为 style.css；只把非 style.css 的单一 css 重命名（多 CSS 时保留并显式合并）
  if (cssFiles.length === 1 && !fs.existsSync(path.join(dir, 'style.css'))) {
    fs.renameSync(path.join(dir, cssFiles[0]), path.join(dir, 'style.css'))
  }
  const styleCss = path.join(dir, 'style.css')
  if (!fs.existsSync(styleCss)) fs.writeFileSync(styleCss, '', 'utf8')
}

// 合并 editor 下除 style.css 外的剩余 css 文件（若有）到 style.css，保证 index.html 只引用一个样式表
const editorDir = path.join(root, 'editor')
const extraCss = fs.readdirSync(editorDir).filter(f => f.endsWith('.css') && f !== 'style.css')
if (extraCss.length) {
  let combined = fs.readFileSync(path.join(editorDir, 'style.css'), 'utf8')
  for (const f of extraCss) {
    combined += '\n' + fs.readFileSync(path.join(editorDir, f), 'utf8')
  }
  fs.writeFileSync(path.join(editorDir, 'style.css'), combined, 'utf8')
}

// 复制 Excalidraw 0.18 官方 prod 字体目录与 data 目录到 editor/fonts、editor/data（本地同源加载，0 CDN 请求）
function copyDirFiles (srcDir, destDir, filter) {
  if (!fs.existsSync(srcDir)) return 0
  fs.mkdirSync(destDir, { recursive: true })
  let count = 0
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const src = path.join(srcDir, entry.name)
    const dest = path.join(destDir, entry.name)
    if (entry.isDirectory()) {
      count += copyDirFiles(src, dest, filter)
    } else if (!filter || filter(entry.name)) {
      fs.copyFileSync(src, dest)
      count++
    }
  }
  return count
}

const prodAssets = nm('@excalidraw', 'excalidraw', 'dist', 'prod')
const fontCount = copyDirFiles(path.join(prodAssets, 'fonts'), path.join(editorDir, 'fonts'))
copyDirFiles(path.join(prodAssets, 'data'), path.join(editorDir, 'data'))
console.log(`excalidraw post-build: copied ${fontCount} font files from @excalidraw/excalidraw dist/prod/fonts`)

// 外链脚本设置 EXCALIDRAW_ASSET_PATH（在 <script type="module"> 之前执行，先于所有 Excalidraw 模块求值）
fs.writeFileSync(path.join(editorDir, 'asset-config.js'), [
  '/* Local asset config for Excalidraw 0.18 (classic external script, runs before deferred module entry). */',
  '(function () {',
  "  window.EXCALIDRAW_ASSET_PATH = new URL('./', window.location.href).href;",
  "  window.EXCALIDRAW_EXPORT_SOURCE = 'https://github.com/viechang/dubuqi-note-extension/tree/main/packages/extension-excalidraw';",
  '})();',
  '',
].join('\n'), 'utf8')

fs.writeFileSync(path.join(editorDir, 'index.html'), `<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    <title>Excalidraw Editor</title>
    <link rel="stylesheet" href="./style.css" />
    <style>
      html, body, #app { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; }
      .excalidraw-canvas-wrap { width: 100vw; height: 100vh; position: relative; }
      .excalidraw-status-footer { display: flex; align-items: center; height: 100%; padding: 0 10px; font-size: 12px; }
      .excalidraw-boot-placeholder { padding: 16px; font-family: system-ui, sans-serif; }
    </style>
  </head>
  <body>
    <div id="app"></div>
    <script src="./asset-config.js"></script>
    <script type="module" src="./index.js"></script>
  </body>
</html>
`, 'utf8')
