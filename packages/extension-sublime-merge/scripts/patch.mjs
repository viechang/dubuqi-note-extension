/**
 * Dubuqi Note 构建后校验（原后处理字符串补丁已下沉到 src/main.ts 源码直接调用窄桥）。
 *
 * 这里不再对压缩后的 JS 做基于变量名/索引的字符串替换，只做确定性断言：
 * 产物必须直接包含窄桥 openInSublimeMerge 调用且不含已删除的 api.rpc。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const file = path.join(root, 'dist', 'index.js')

function fail (message) {
  console.error(`[patch] ${message}`)
  process.exit(1)
}

if (!fs.existsSync(file)) {
  fail(`missing build output: ${path.relative(root, file)}`)
}

const source = fs.readFileSync(file, 'utf8')
const newId = '@viechang/extension-sublime-merge'

if (source.includes('api.rpc')) fail('bundle still contains api.rpc')
if (!source.includes('openInSublimeMerge')) fail('bundle is missing bridge openInSublimeMerge call')
if (!source.includes(newId)) fail(`bundle does not contain new extension id: ${newId}`)

console.log('[patch] Sublime Merge bridge check passed (native source bridge, no post-build rewrite needed)')
