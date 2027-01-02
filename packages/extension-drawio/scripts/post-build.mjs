import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

for (const dirName of ['main', 'editor']) {
  const dir = path.join(root, dirName)
  fs.mkdirSync(dir, { recursive: true })
  const cssFiles = fs.readdirSync(dir).filter(f => f.endsWith('.css') && f !== 'style.css')
  if (cssFiles.length === 1 && !fs.existsSync(path.join(dir, 'style.css'))) {
    fs.renameSync(path.join(dir, cssFiles[0]), path.join(dir, 'style.css'))
  }
}

fs.copyFileSync(path.join(root, 'src', 'drawio-boot.js'), path.join(root, 'main', 'drawio-boot.js'))

// 确保 main/style.css 存在（package.json 声明了 style 入口）
const mainCss = path.join(root, 'main', 'style.css')
if (!fs.existsSync(mainCss)) fs.writeFileSync(mainCss, '', 'utf8')

// editor/index.html：零内联脚本，只有经典外链 script（在宿主 P3 下同样满足 script-src 'self'）
fs.writeFileSync(path.join(root, 'editor', 'index.html'), `<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    <title>Draw.io Editor</title>
    <link rel="stylesheet" href="./style.css" />
    <style>
      html, body { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; }
    </style>
  </head>
  <body>
    <script src="./index.js"></script>
  </body>
</html>
`, 'utf8')
