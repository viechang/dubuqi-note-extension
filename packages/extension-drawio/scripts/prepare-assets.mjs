/**
 * 纯 Node（零第三方依赖）准备 Draw.io 静态子站资源（上游为 git submodule，不入本仓库 git）。
 *
 * 从上游 npm 包 @yank-note/extension-drawio@2.7.0 的官方 tarball 下载并按固定 sha512 校验完整性，
 * 仅提取 `package/drawio/` 目录到本包 `drawio/`（包发布时通过 package.json files 一并打包）。
 * 使用 .upstream-drawio-<ver>.sha512 标记文件实现幂等缓存，CI 与本地 `npm run verify` / 发布前均可安全重复调用。
 */
import fs from 'node:fs'
import path from 'node:path'
import { createHash } from 'node:crypto'
import { gunzipSync } from 'node:zlib'
import { fileURLToPath } from 'node:url'

const PKG_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const UPSTREAM_VERSION = '2.7.0'
const EXPECTED_SHA512 = '4VLUG9TbHnHWgUSr6UtilrSdwuBtnfXaAJvXQwCS+1QSnPFpQpF1N2vyuvnU5n2fMx9/7pk2Fnb5Wir20PaOUQ=='
const DEST_DIR = path.join(PKG_ROOT, 'drawio')
const MARKER = path.join(PKG_ROOT, `.drawio-assets-${UPSTREAM_VERSION}.sha512`)
const URLS = [
  `https://registry.npmjs.org/@yank-note/extension-drawio/-/extension-drawio-${UPSTREAM_VERSION}.tgz`,
  `https://registry.npmmirror.com/@yank-note/extension-drawio/-/extension-drawio-${UPSTREAM_VERSION}.tgz`,
]

function readCString (buf, start, end) {
  let endIdx = end
  while (endIdx > start && buf[endIdx - 1] === 0) endIdx--
  const slice = buf.subarray(start, endIdx)
  const nul = slice.indexOf(0)
  return slice.subarray(0, nul === -1 ? slice.length : nul).toString('utf8')
}

function parsePax (text) {
  const out = {}
  let pos = 0
  while (pos < text.length) {
    const sp = text.indexOf(' ', pos)
    if (sp === -1) break
    const len = Number.parseInt(text.slice(pos, sp), 10)
    if (!Number.isInteger(len) || len <= 0) break
    const record = text.slice(sp + 1, pos + len)
    const eq = record.indexOf('=')
    if (eq > 0) out[record.slice(0, eq)] = record.slice(eq + 1).replace(/\n$/, '')
    pos += len
  }
  return out
}

function extractDrawioDir (tarBuf) {
  let offset = 0
  let pendingLongName = null
  let pendingPax = {}
  let extracted = 0
  let zeroBlocks = 0

  const safeJoin = (rel) => {
    const parts = rel.split('/').filter(Boolean)
    if (parts.some(p => p === '..')) throw new Error('Unsafe tar entry path: ' + rel)
    return path.join(DEST_DIR, ...parts)
  }

  while (offset + 512 <= tarBuf.length) {
    const hdr = tarBuf.subarray(offset, offset + 512)
    if (hdr.every(b => b === 0)) {
      zeroBlocks++
      offset += 512
      if (zeroBlocks >= 2) break
      continue
    }
    zeroBlocks = 0

    const nameRaw = readCString(hdr, 0, 100)
    const prefix = readCString(hdr, 345, 500)
    const typeflag = String.fromCharCode(hdr[156] || 48)
    let size = Number.parseInt(hdr.subarray(124, 136).toString('ascii').replace(/\0.*$/, '').trim() || '0', 8)
    if (!Number.isFinite(size) || size < 0) size = 0
    const dataStart = offset + 512
    const dataEnd = dataStart + size
    if (dataEnd > tarBuf.length) break

    offset = dataStart + Math.ceil(size / 512) * 512

    if (typeflag === 'L') {
      pendingLongName = readCString(tarBuf, dataStart, dataEnd)
      continue
    }
    if (typeflag === 'x' || typeflag === 'g') {
      if (typeflag === 'x') pendingPax = { ...pendingPax, ...parsePax(tarBuf.subarray(dataStart, dataEnd).toString('utf8')) }
      continue
    }

    const fullEntryName = pendingPax.path || pendingLongName || (prefix ? `${prefix}/${nameRaw}` : nameRaw)
    if (pendingPax.size !== undefined) {
      size = Number(pendingPax.size) || size
    }
    pendingLongName = null
    pendingPax = {}

    if (!fullEntryName.startsWith('package/drawio/')) continue
    const rel = fullEntryName.slice('package/drawio/'.length)
    if (!rel || rel.endsWith('/')) {
      if (rel) fs.mkdirSync(safeJoin(rel), { recursive: true })
      continue
    }

    const dest = safeJoin(rel)
    fs.mkdirSync(path.dirname(dest), { recursive: true })
    // size 以头部为准（PAX size 覆盖已在前一 offset 步进外处理极端情况，上游 tarball 为标准常规大小）
    fs.writeFileSync(dest, tarBuf.subarray(dataStart, Math.min(dataEnd, tarBuf.length)))
    extracted++
  }

  return extracted
}

async function downloadBuffer () {
  let lastErr
  for (const url of URLS) {
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const res = await fetch(url, { signal: AbortSignal.timeout(180_000), headers: { 'user-agent': 'dubuqi-note-drawio-assets/1.0' } })
        if (!res.ok) throw new Error(`HTTP ${res.status} ${url}`)
        return Buffer.from(await res.arrayBuffer())
      } catch (err) {
        lastErr = err
      }
    }
  }
  throw lastErr
}

export async function ensureDrawioAssets () {
  const markerOk = fs.existsSync(MARKER) &&
    fs.readFileSync(MARKER, 'utf8').trim() === EXPECTED_SHA512 &&
    fs.existsSync(path.join(DEST_DIR, 'src/main/webapp/js/viewer.min.js')) &&
    fs.existsSync(path.join(DEST_DIR, 'src/main/webapp/index.html'))

  if (markerOk) {
    return { skipped: true, dir: DEST_DIR }
  }

  // 直接覆盖写目标文件（不使用递归删除，兼容宿主安全删除约束），提取完成后写标记文件。
  fs.mkdirSync(DEST_DIR, { recursive: true })

  console.log(`[drawio-assets] downloading upstream @yank-note/extension-drawio@${UPSTREAM_VERSION} tarball...`)
  const tgz = await downloadBuffer()
  const digest = createHash('sha512').update(tgz).digest('base64')
  if (digest !== EXPECTED_SHA512) {
    throw new Error(`drawio upstream tarball sha512 mismatch: got ${digest}, expected ${EXPECTED_SHA512}`)
  }

  const tarBuf = gunzipSync(tgz)
  const count = extractDrawioDir(tarBuf)
  if (count < 100 || !fs.existsSync(path.join(DEST_DIR, 'src/main/webapp/js/viewer.min.js'))) {
    throw new Error(`drawio webapp extraction incomplete (files=${count})`)
  }

  fs.writeFileSync(MARKER, EXPECTED_SHA512 + '\n', 'utf8')
  console.log(`[drawio-assets] extracted ${count} files to packages/extension-drawio/drawio`)
  return { skipped: false, count, dir: DEST_DIR }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  ensureDrawioAssets().catch(err => {
    console.error('[drawio-assets] failed:', err)
    process.exit(1)
  })
}
