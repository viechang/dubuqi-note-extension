import type { DeflateFn } from './host'

export const settingKeyKrokiUrl = 'plugin.kroki.img-url'
export const defaultKrokiImgUrl = 'https://kroki.io/{type}/svg/{payload}'
export const localKrokiExampleUrl = 'http://localhost:8000/{type}/svg/{payload}'

export const KROKI_TYPES = [
  'wavedrom', 'blockdiag', 'bpmn', 'bytefield', 'seqdiag', 'actdiag', 'nwdiag', 'packetdiag', 'rackdiag',
  'c4plantuml', 'd2', 'dbml', 'ditaa', 'erd', 'excalidraw', 'graphviz', 'mermaid', 'nomnoml', 'pikchr',
  'plantuml', 'structurizr', 'svgbob', 'symbolator', 'tikz', 'umlet', 'vega', 'vegalite', 'wireviz',
] as const

const TYPE_NAME_RE = /^[a-z0-9_-]{1,40}$/i
const CHUNK_SIZE = 0x8000

/** 分块把 Uint8Array 转 binary string，避免 `String.fromCharCode.apply(null, bigArr)` 超过调用栈上限。 */
export function bytesToBinaryString (bytes: Uint8Array): string {
  let binary = ''
  for (let i = 0; i < bytes.length; i += CHUNK_SIZE) {
    binary += String.fromCharCode(...bytes.subarray(i, i + CHUNK_SIZE))
  }
  return binary
}

export function bytesToBase64 (bytes: Uint8Array): string {
  return btoa(bytesToBinaryString(bytes))
}

export function encodeKrokiPayload (text: string, deflate: DeflateFn): string {
  const data = new TextEncoder().encode(text)
  const compressed = deflate(data, { level: 9 })
  return bytesToBase64(compressed).replace(/\+/g, '-').replace(/\//g, '_')
}

export type BuildKrokiUrlResult =
  | { ok: true, url: string }
  | { ok: false, reason: 'template' | 'type' }

export function buildKrokiUrl (template: unknown, type: string, code: string, deflate: DeflateFn): BuildKrokiUrlResult {
  const tpl = typeof template === 'string' ? template.trim() : ''
  if (!/^https?:\/\//i.test(tpl) || !tpl.includes('{type}') || !tpl.includes('{payload}')) {
    return { ok: false, reason: 'template' }
  }
  const cleanType = (type || '').trim()
  if (!TYPE_NAME_RE.test(cleanType)) {
    return { ok: false, reason: 'type' }
  }

  const payload = encodeKrokiPayload(code, deflate)
  const url = tpl
    .replaceAll('{type}', encodeURIComponent(cleanType.toLowerCase()))
    .replaceAll('{payload}', payload)

  try {
    const parsed = new URL(url)
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return { ok: false, reason: 'template' }
  } catch {
    return { ok: false, reason: 'template' }
  }
  return { ok: true, url }
}

export interface KrokiFenceMatch {
  type: string
  code: string
  attrs?: Record<string, unknown>
}

interface TokenLike {
  info?: string
  content: string
  meta?: { attrs?: Record<string, unknown> } | null
}

/** 解析 ```kroki 代码块或首行 `--kroki-- <type>` 标记；非 Kroki 块返回 null。 */
export function parseKrokiToken (token: TokenLike): KrokiFenceMatch | null {
  const raw = token.content.replace(/\r\n?/g, '\n')
  const trimmed = raw.trim()
  if (!trimmed) return null
  const lines = trimmed.split('\n')
  const firstLine = (lines[0] || '').trim()
  const info = (token.info || '').trim().split(/\s+/)[0]

  if (info === 'kroki') {
    if (!TYPE_NAME_RE.test(firstLine) || lines.length < 2) return null
    const code = lines.slice(1).join('\n').trim()
    if (!code) return null
    return { type: firstLine, code, attrs: token.meta?.attrs }
  }

  const match = firstLine.match(/--kroki--\s*([a-zA-Z0-9_-]+)/)
  if (match && match[1]) {
    const code = lines.slice(1).join('\n').trim()
    if (!code) return null
    return { type: match[1], code, attrs: token.meta?.attrs }
  }

  return null
}

/** 简易 LRU 缓存：避免滚动/重渲染反复请求相同 Kroki 图，限制最大条目数防无限增长。 */
export class SimpleLruCache<T> {
  private readonly map = new Map<string, T>()

  constructor (private readonly maxEntries = 50) {}

  get (key: string): T | undefined {
    if (!this.map.has(key)) return undefined
    const value = this.map.get(key) as T
    this.map.delete(key)
    this.map.set(key, value)
    return value
  }

  set (key: string, value: T): void {
    if (this.map.has(key)) this.map.delete(key)
    this.map.set(key, value)
    while (this.map.size > this.maxEntries) {
      const oldest = this.map.keys().next().value
      if (oldest === undefined) break
      this.map.delete(oldest)
    }
  }

  clear (): void {
    this.map.clear()
  }

  get size (): number {
    return this.map.size
  }
}
