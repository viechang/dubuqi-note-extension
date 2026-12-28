/**
 * Dubuqi Note 内置补丁：让 Sublime Merge 扩展适配主进程窄桥。
 *
 * 上游产物通过 `ctx.api.rpc` 在渲染层拼接并执行 Node 代码调用 Sublime Merge；
 * Dubuqi Note 收紧了渲染层权限，这里在构建后把该调用替换为
 * `__YN_BRIDGE__.extension.openInSublimeMerge({ repo, path, type })`。
 * 脚本是确定性、幂等的。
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

if (source.includes('b.extension.openInSublimeMerge')) {
  if (source.includes('api.rpc')) fail('bundle still contains api.rpc')
  console.log('[patch] Sublime Merge bridge patch: already applied')
  process.exit(0)
}

const start = source.indexOf("i.api.rpc(`return require('util')")
if (start < 0) {
  fail('api.rpc util pattern not found')
}
const end = source.indexOf('`).catch(', start)
if (end < 0) {
  fail('api.rpc end marker not found')
}

const replacement = '(()=>{const b=globalThis.__YN_BRIDGE__;return b&&b.extension&&typeof b.extension.openInSublimeMerge==="function"?b.extension.openInSublimeMerge({repo:e.repo,path:e.path,type:e.type}):Promise.reject(new Error("Sublime Merge is only available in Dubuqi Note desktop"))})()'
const next = source.slice(0, start) + replacement + source.slice(end + 2)

if (next.includes('api.rpc')) fail('bundle still contains api.rpc after patch')
if (!next.includes(newId)) fail(`bundle does not contain new extension id: ${newId}`)

fs.writeFileSync(file, next)
console.log('[patch] Sublime Merge bridge patch: applied')
