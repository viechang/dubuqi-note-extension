/**
 * 纯 Node（零第三方依赖）准备 Draw.io 官方静态 Webapp（draw.war，不入 git）。
 *
 * 来源：jgraph/drawio 官方 GitHub Release `v33.0.2` 的 `draw.war`（zip 格式），
 * 下载后校验固定 sha512，再经 ZIP 中央目录（Central Directory）逐条解压到本包 `webapp/`
 * （跳过 Java 服务端目录 `WEB-INF/` 与 `META-INF/`，只保留纯静态前端运行资源）。
 *
 * 纯 Node 实现原因：CI `publish.yml` 发布前直接调用本脚本、不执行 `pnpm install`。
 */
import fs from 'node:fs'
import path from 'node:path'
import { createHash } from 'node:crypto'
import { inflateRawSync } from 'node:zlib'
import { fileURLToPath } from 'node:url'

const PKG_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
export const DRAWIO_WAR_VERSION = '33.0.2'
const EXPECTED_SHA512 = 'Q5dRiMwbGYBNjQGbJMltTwmJ8j1uoeBbf68UWhUlDvFTI1jAj9l0gzP1Ck3TkyJGLlLnR9OgKqAL4MKpbC+Jew=='
const DEST_DIR = path.join(PKG_ROOT, 'webapp')
const MARKER = path.join(PKG_ROOT, `.drawio-assets-${DRAWIO_WAR_VERSION}.sha512`)
const URLS = [
  `https://github.com/jgraph/drawio/releases/download/v${DRAWIO_WAR_VERSION}/draw.war`,
]

function readZipEntries (buf) {
  let eocd = -1
  const minScan = Math.max(0, buf.length - 65558)
  for (let i = buf.length - 22; i >= minScan; i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocd = i
      break
    }
  }
  if (eocd < 0) throw new Error('Invalid ZIP: End Of Central Directory not found')
  const count = buf.readUInt16LE(eocd + 10)
  let off = buf.readUInt32LE(eocd + 16)
  const entries = []

  for (let i = 0; i < count; i++) {
    if (off + 46 > buf.length || buf.readUInt32LE(off) !== 0x02014b50) {
      throw new Error('Invalid ZIP: bad Central Directory signature')
    }
    const method = buf.readUInt16LE(off + 10)
    const csize = buf.readUInt32LE(off + 20)
    const usize = buf.readUInt32LE(off + 24)
    const nlen = buf.readUInt16LE(off + 28)
    const elen = buf.readUInt16LE(off + 30)
    const clen = buf.readUInt16LE(off + 32)
    const lho = buf.readUInt32LE(off + 42)
    const name = buf.subarray(off + 46, off + 46 + nlen).toString('utf8')
    if (usize === 0xffffffff || csize === 0xffffffff || lho === 0xffffffff) {
      throw new Error('ZIP64 entry not supported in pure extractor: ' + name)
    }
    entries.push({ name, method, csize, usize, lho })
    off += 46 + nlen + elen + clen
  }
  return entries
}

function extractZipEntry (buf, entry) {
  const { lho } = entry
  if (buf.readUInt32LE(lho) !== 0x04034b50) throw new Error('Invalid ZIP local header for ' + entry.name)
  const nlen = buf.readUInt16LE(lho + 26)
  const elen = buf.readUInt16LE(lho + 28)
  const start = lho + 30 + nlen + elen
  const raw = buf.subarray(start, start + entry.csize)
  const data = entry.method === 0 ? raw : entry.method === 8 ? inflateRawSync(raw) : null
  if (!data) throw new Error(`Unsupported ZIP compression method ${entry.method} for ${entry.name}`)
  if (data.length !== entry.usize) {
    throw new Error(`ZIP size mismatch for ${entry.name}: expected ${entry.usize}, got ${data.length}`)
  }
  return data
}

function safeDestPath (rel) {
  const parts = rel.split('/').filter(Boolean)
  if (!parts.length || parts.some(p => p === '..' || p.includes('\\') || p.includes('\0'))) {
    throw new Error('Unsafe zip entry path: ' + rel)
  }
  const dest = path.resolve(DEST_DIR, ...parts)
  if (!dest.startsWith(path.resolve(DEST_DIR) + path.sep)) {
    throw new Error('Zip entry escapes destination: ' + rel)
  }
  return dest
}

async function downloadBuffer () {
  let lastErr
  for (const url of URLS) {
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const res = await fetch(url, {
          signal: AbortSignal.timeout(300_000),
          headers: { 'user-agent': 'dubuqi-note-drawio-webapp/2.8.0' },
          redirect: 'follow',
        })
        if (!res.ok) throw new Error(`HTTP ${res.status} ${url}`)
        return Buffer.from(await res.arrayBuffer())
      } catch (err) {
        lastErr = err
        console.warn(`[drawio-assets] download attempt ${attempt} failed: ${err instanceof Error ? err.message : String(err)}`)
      }
    }
  }
  throw lastErr
}

export async function ensureDrawioAssets () {
  const markerOk = fs.existsSync(MARKER) &&
    fs.readFileSync(MARKER, 'utf8').trim() === EXPECTED_SHA512 &&
    fs.existsSync(path.join(DEST_DIR, 'js', 'viewer.min.js')) &&
    fs.existsSync(path.join(DEST_DIR, 'js', 'app.min.js')) &&
    fs.existsSync(path.join(DEST_DIR, 'math4', 'es5', 'drawio-mathjax.min.js')) &&
    fs.existsSync(path.join(DEST_DIR, 'index.html'))

  if (markerOk) {
    return { skipped: true, dir: DEST_DIR }
  }

  fs.mkdirSync(DEST_DIR, { recursive: true })
  console.log(`[drawio-assets] downloading official draw.war v${DRAWIO_WAR_VERSION}...`)
  const war = await downloadBuffer()
  const digest = createHash('sha512').update(war).digest('base64')
  if (digest !== EXPECTED_SHA512) {
    throw new Error(`draw.war sha512 mismatch: got ${digest}, expected ${EXPECTED_SHA512}`)
  }

  const entries = readZipEntries(war)
  let extracted = 0
  for (const entry of entries) {
    if (entry.name.endsWith('/')) continue
    if (entry.name.startsWith('WEB-INF/') || entry.name.startsWith('META-INF/')) continue
    const dest = safeDestPath(entry.name)
    fs.mkdirSync(path.dirname(dest), { recursive: true })
    fs.writeFileSync(dest, extractZipEntry(war, entry))
    extracted++
  }

  if (extracted < 500 || !fs.existsSync(path.join(DEST_DIR, 'js', 'viewer.min.js'))) {
    throw new Error(`draw.io webapp extraction incomplete (files=${extracted})`)
  }

  fs.writeFileSync(MARKER, EXPECTED_SHA512 + '\n', 'utf8')
  console.log(`[drawio-assets] extracted ${extracted} files to packages/extension-drawio/webapp`)
  return { skipped: false, count: extracted, dir: DEST_DIR }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  ensureDrawioAssets().catch(err => {
    console.error('[drawio-assets] failed:', err)
    process.exit(1)
  })
}
