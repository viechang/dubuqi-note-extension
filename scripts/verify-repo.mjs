/**
 * 校验仓库内 5 个扩展包的元数据、产物、文档与合规项。
 *
 * 用法：node scripts/verify-repo.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const packagesDir = path.join(root, 'packages')
const errors = []

function check (condition, message) {
  if (!condition) errors.push(message)
}

const expected = {
  'extension-reveal-js': { name: '@viechang/extension-reveal-js', version: '1.10.0', artifacts: ['dist'] },
  'extension-sublime-merge': { name: '@viechang/extension-sublime-merge', version: '1.6.0', artifacts: ['dist'] },
  'extension-spellchecker': { name: '@viechang/extension-spellchecker', version: '1.0.8', artifacts: ['dist'] },
  'extension-univer': { name: '@viechang/extension-univer', version: '1.0.0', artifacts: ['dist', 'univer'] },
  'extension-repl': { name: '@viechang/extension-repl', version: '1.4.0', artifacts: ['main', 'editor'] },
}

const dirs = fs.readdirSync(packagesDir, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort()
check(JSON.stringify(dirs) === JSON.stringify(Object.keys(expected).sort()), `unexpected packages directories: ${dirs.join(', ')}`)

for (const [dir, info] of Object.entries(expected)) {
  const pkgDir = path.join(packagesDir, dir)
  const pkgFile = path.join(pkgDir, 'package.json')
  if (!fs.existsSync(pkgFile)) {
    errors.push(`${dir}: missing package.json`)
    continue
  }
  const pkg = JSON.parse(fs.readFileSync(pkgFile, 'utf8'))

  check(pkg.name === info.name, `${dir}: unexpected name ${pkg.name}`)
  check(pkg.version === info.version, `${dir}: unexpected version ${pkg.version}`)
  check(!String(pkg.version).includes('+'), `${dir}: version must be plain semver (${pkg.version})`)
  check(pkg.license === 'AGPL-3.0', `${dir}: license must be AGPL-3.0`)
  check(pkg.author && pkg.author.name === 'Dubuqi Note', `${dir}: author should be Dubuqi Note`)
  check(pkg.engines && typeof pkg.engines['yank-note'] === 'string', `${dir}: engines['yank-note'] missing`)
  check(!('origin' in pkg), `${dir}: origin must be removed from package.json`)
  check(!('dist' in pkg), `${dir}: dist must be removed from package.json`)
  check(pkg.publishConfig && pkg.publishConfig.access === 'public', `${dir}: publishConfig.access must be public`)
  check(pkg.repository && pkg.repository.directory === `packages/${dir}`, `${dir}: repository.directory mismatch`)
  check(pkg.homepage === `https://github.com/viechang/dubuqi-note-extension/tree/main/packages/${dir}`, `${dir}: homepage mismatch`)
  check(Array.isArray(pkg.files), `${dir}: files whitelist missing`)
  check(pkg.files && pkg.files.includes('README.md') && pkg.files.includes('CHANGELOG.md') && pkg.files.includes('LICENSE') && pkg.files.includes('UPSTREAM.md'), `${dir}: files whitelist must include docs`)
  check(pkg.scripts && pkg.scripts.build && pkg.scripts.verify && pkg.scripts.prepublishOnly, `${dir}: scripts build/verify/prepublishOnly missing`)
  check(!(pkg.files || []).includes('src'), `${dir}: files whitelist should not include src`)
  check(!pkg.scripts || !String(pkg.scripts.build).includes('vue-tsc'), `${dir}: build script should not run vue-tsc`)

  for (const file of ['README.md', 'CHANGELOG.md', 'LICENSE', 'UPSTREAM.md']) {
    check(fs.existsSync(path.join(pkgDir, file)), `${dir}: missing ${file}`)
  }
  check(fs.existsSync(path.join(pkgDir, pkg.icon || '')), `${dir}: icon file missing (${pkg.icon})`)
  check(fs.existsSync(path.join(pkgDir, 'src')), `${dir}: source directory missing`)

  const readmeFile = path.join(pkgDir, 'README.md')
  if (fs.existsSync(readmeFile)) {
    const readme = fs.readFileSync(readmeFile, 'utf8')
    check(readme.includes('非 Yank Note 官方扩展'), `${dir}: README missing fork notice`)
    const images = [...readme.matchAll(/!\[[^\]]*\]\(([^)]+)\)/g)].map((match) => match[1].trim())
    for (const image of images) {
      check(/^https:\/\//.test(image), `${dir}: README contains non-https image: ${image}`)
    }
  }

  const changelogFile = path.join(pkgDir, 'CHANGELOG.md')
  if (fs.existsSync(changelogFile)) {
    const changelog = fs.readFileSync(changelogFile, 'utf8')
    check(changelog.startsWith(`# ${info.version} (2026-12-28)`), `${dir}: CHANGELOG must start with release section for ${info.version}`)
  }

  for (const artifact of info.artifacts) {
    check(fs.existsSync(path.join(pkgDir, artifact)), `${dir}: missing artifact directory ${artifact}`)
  }

  // run package's own verify-dist
  try {
    execFileSync(process.execPath, [path.join(pkgDir, 'scripts', 'verify-dist.mjs')], { cwd: pkgDir, stdio: 'pipe' })
  } catch (error) {
    errors.push(`${dir}: verify-dist failed: ${String(error.stderr || error.message).trim()}`)
  }

  // scan built artifacts for legacy ids
  const oldId = `@yank-note/extension-${dir.replace(/^extension-/, '')}`
  for (const artifact of info.artifacts) {
    const artifactDir = path.join(pkgDir, artifact)
    if (!fs.existsSync(artifactDir)) continue
    const walk = (dirPath) => {
      for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
        const full = path.join(dirPath, entry.name)
        if (entry.isDirectory()) walk(full)
        else if (/\.(js|mjs|cjs|css|html|json|svg)$/.test(entry.name)) {
          const text = fs.readFileSync(full, 'utf8')
          check(!text.includes(oldId), `${dir}: legacy id ${oldId} remains in ${path.relative(root, full)}`)
        }
      }
    }
    walk(artifactDir)
  }
}

// scan tracked text files for private paths / secrets
const textExt = /\.(js|mjs|cjs|ts|vue|json|md|yml|yaml|html|css|svg|txt|sh)$/
const skipDirs = new Set(['node_modules', '.git'])
const skipFiles = new Set([path.join('scripts', 'verify-repo.mjs')])
function scanPrivate (dirPath) {
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    if (skipDirs.has(entry.name)) continue
    const full = path.join(dirPath, entry.name)
    if (entry.isDirectory()) scanPrivate(full)
    else if (textExt.test(entry.name) && !skipFiles.has(path.relative(root, full))) {
      const text = fs.readFileSync(full, 'utf8')
      const rel = path.relative(root, full)
      for (const marker of ['P:\\yn', 'P:/yn', 'C:\\Users\\viechang', 'C:/Users/viechang', 'ghp_', 'gho_']) {
        if (text.includes(marker)) errors.push(`private marker "${marker}" found in ${rel}`)
      }
    }
  }
}
scanPrivate(root)

if (errors.length) {
  console.error('verify-repo failed:')
  for (const error of errors) console.error(`- ${error}`)
  process.exit(1)
}
console.log(`verify-repo passed: ${Object.keys(expected).length} packages`)
