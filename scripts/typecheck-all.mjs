import { spawnSync } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { REFACTORED_PACKAGES } from './check-refactored-rules.mjs'

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const helper = path.join(repoRoot, 'scripts', 'typecheck-package.mjs')

for (const dir of REFACTORED_PACKAGES) {
  const cwd = path.join(repoRoot, 'packages', dir)
  const result = spawnSync(process.execPath, [helper], { cwd, stdio: 'inherit', env: process.env })
  if (result.status !== 0) {
    process.exit(result.status || 1)
  }
}
