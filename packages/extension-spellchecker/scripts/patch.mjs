/**
 * Dubuqi Note 内置补丁：让 Spell Checker 扩展适配主进程窄桥。
 *
 * 上游产物通过 `ctx.api.rpc` 在渲染层执行 Node 代码读取扩展数据目录；
 * Dubuqi Note 收紧了渲染层权限，这里在构建后把该调用替换为
 * `__YN_BRIDGE__.extension.getUserDataPath()`。脚本是确定性、幂等的。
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
const newId = '@viechang/extension-spellchecker'

if (source.includes('extension.getUserDataPath()')) {
  if (source.includes('api.rpc')) fail('bundle still contains api.rpc')
  console.log('[patch] Spellchecker bridge patch: already applied')
  process.exit(0)
}

const pattern = /await ([A-Za-z_$][\w$]*)\.api\.rpc\((["'])return require\((?:'|\\?)\.\/constant(?:'|\\?)\)\.USER_DATA\2\)/
const match = source.match(pattern)
if (!match) {
  fail('api.rpc USER_DATA pattern not found')
}

const replacement = 'await (globalThis.__YN_BRIDGE__&&globalThis.__YN_BRIDGE__.extension&&typeof globalThis.__YN_BRIDGE__.extension.getUserDataPath==="function"?globalThis.__YN_BRIDGE__.extension.getUserDataPath():Promise.resolve(""))'
const next = source.replace(pattern, replacement)

if (next.includes('api.rpc')) fail('bundle still contains api.rpc after patch')
if (!next.includes(newId)) fail(`bundle does not contain new extension id: ${newId}`)

fs.writeFileSync(file, next)
console.log('[patch] Spellchecker bridge patch: applied')
