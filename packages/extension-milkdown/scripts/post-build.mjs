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
  const styleCss = path.join(dir, 'style.css')
  if (!fs.existsSync(styleCss)) fs.writeFileSync(styleCss, '', 'utf8')
}

// 如果 editor/ 下还有多个 css（非 style.css），合并进 style.css 保证 /embed/ 只链接一份样式
const editorDir = path.join(root, 'editor')
const extraCss = fs.readdirSync(editorDir).filter(f => f.endsWith('.css') && f !== 'style.css')
if (extraCss.length) {
  let combined = fs.readFileSync(path.join(editorDir, 'style.css'), 'utf8')
  for (const f of extraCss) combined += '\n' + fs.readFileSync(path.join(editorDir, f), 'utf8')
  fs.writeFileSync(path.join(editorDir, 'style.css'), combined, 'utf8')
}
