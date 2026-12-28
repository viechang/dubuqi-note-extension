/**
 * 逐包执行 npm pack --dry-run 或 npm publish --dry-run --access public。
 *
 * 用法：
 *   node scripts/pack-all.mjs --dry-run
 *   node scripts/pack-all.mjs --publish-dry
 */
import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const packagesDir = path.join(root, 'packages')
const args = process.argv.slice(2)
const mode = args.includes('--publish-dry') ? 'publish-dry' : 'dry-run'

const dirs = fs.readdirSync(packagesDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort()

let failed = 0
for (const dir of dirs) {
  const pkgDir = path.join(packagesDir, dir)
  const pkg = JSON.parse(fs.readFileSync(path.join(pkgDir, 'package.json'), 'utf8'))
  const npmArgs = mode === 'publish-dry'
    ? ['publish', '--dry-run', '--access', 'public']
    : ['pack', '--dry-run']
  console.log(`\n=== ${pkg.name}@${pkg.version} (${mode}) ===`)
  const result = spawnSync(process.platform === 'win32' ? 'npm.cmd' : 'npm', npmArgs, {
    cwd: pkgDir,
    stdio: 'inherit',
    shell: process.platform === 'win32',
  })
  if (result.status !== 0) {
    failed++
    console.error(`FAILED: ${pkg.name}@${pkg.version}`)
  }
}

if (failed) {
  console.error(`\n${failed} package(s) failed`)
  process.exit(1)
}
console.log(`\nAll ${dirs.length} packages passed (${mode})`)
