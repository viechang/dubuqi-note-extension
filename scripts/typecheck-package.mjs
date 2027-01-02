/**
 * 单包严格类型检查（与主程序一致的 TS 7.1 native tsc + TS6 vue-tsc 双层校验）。
 *
 * 用法（在包 package.json 中）："typecheck": "node ../../scripts/typecheck-package.mjs"
 */
import { createRequire } from 'node:module'
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const pkgDir = process.cwd()
const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const tsconfig = path.join(pkgDir, 'tsconfig.json')

if (!fs.existsSync(tsconfig)) {
  console.error(`[typecheck] missing tsconfig.json in ${pkgDir}`)
  process.exit(1)
}

const requireFromPkg = createRequire(path.join(pkgDir, 'package.json'))

function runNode (args, label) {
  const result = spawnSync(process.execPath, args, { cwd: pkgDir, stdio: 'inherit', env: process.env })
  if (result.error) {
    console.error(`[typecheck] ${label} failed to start:`, result.error)
    process.exit(1)
  }
  if (result.status !== 0) {
    console.error(`[typecheck] ${label} failed with exit code ${result.status} (${path.basename(pkgDir)})`)
    process.exit(result.status || 1)
  }
}

function resolvePackageBin (pkgName, relBin) {
  let pkgJsonPath
  try {
    pkgJsonPath = requireFromPkg.resolve(`${pkgName}/package.json`)
  } catch {
    let dir = path.dirname(requireFromPkg.resolve(pkgName))
    while (dir !== path.dirname(dir)) {
      const candidate = path.join(dir, 'package.json')
      if (fs.existsSync(candidate) && JSON.parse(fs.readFileSync(candidate, 'utf8')).name === pkgName) {
        pkgJsonPath = candidate
        break
      }
      dir = path.dirname(dir)
    }
  }
  if (!pkgJsonPath) throw new Error(`Cannot locate package root for ${pkgName}`)
  return path.join(path.dirname(pkgJsonPath), relBin)
}

const tscBin = resolvePackageBin('typescript', 'bin/tsc')
runNode([tscBin, '--noEmit', '-p', tsconfig], 'tsc 7.1 --noEmit')

const vueTscBin = resolvePackageBin('vue-tsc', 'bin/vue-tsc.js')
const hookPath = path.join(repoRoot, 'scripts', 'ts6-hook.cjs')
runNode(['-r', hookPath, vueTscBin, '--noEmit', '-p', tsconfig], 'vue-tsc (TS6 hook) --noEmit')

console.log(`[typecheck] passed: ${path.basename(pkgDir)} (tsc 7.1 + vue-tsc TS6)`)
