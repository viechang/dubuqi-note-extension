import fs from 'node:fs'
import path from 'node:path'

fs.mkdirSync('main', { recursive: true })
fs.copyFileSync('src/drawio-boot.js', path.join('main', 'drawio-boot.js'))
fs.copyFileSync('src/index.html', path.join('editor', 'index.html'))
