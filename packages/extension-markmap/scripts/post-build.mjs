import fs from 'node:fs'
import path from 'node:path'

const dir = path.resolve("dist")
if (fs.existsSync(dir)) {
  const cssFiles = fs.readdirSync(dir).filter(f => f.endsWith('.css') && f !== 'style.css')
  if (cssFiles.length === 1 && !fs.existsSync(path.join(dir, 'style.css'))) {
    fs.renameSync(path.join(dir, cssFiles[0]), path.join(dir, 'style.css'))
  }
}

for (const f of fs.readdirSync(path.resolve('vendor'))) fs.copyFileSync(path.resolve('vendor', f), path.join("dist", f))
