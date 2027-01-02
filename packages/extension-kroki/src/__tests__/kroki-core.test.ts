import { deflateSync } from 'node:zlib'
import { describe, expect, it } from 'vitest'

const deflate = (data: Uint8Array, opts?: { level?: number }) =>
  new Uint8Array(deflateSync(data, { level: opts?.level }))
import {
  buildKrokiUrl,
  encodeKrokiPayload,
  parseKrokiToken,
  SimpleLruCache,
} from '../kroki-core'

const deflateFn = (data: Uint8Array, opts?: { level?: number }) => deflate(data, opts)

describe('kroki-core', () => {
  it('encodes kroki base64url payload and handles large inputs without stack overflow', () => {
    const payload = encodeKrokiPayload('Alice -> Bob: hi', deflateFn)
    expect(payload).toMatch(/^[A-Za-z0-9_-]+={0,2}$/)
    expect(payload).not.toContain('+')
    expect(payload).not.toContain('/')

    // 大文本压缩后仍有数 KB，验证分块 fromCharCode 不溢出
    const big = 'sequenceDiagram\n' + 'Alice->Bob: hello world\n'.repeat(20000)
    const bigPayload = encodeKrokiPayload(big, deflateFn)
    expect(bigPayload.length).toBeGreaterThan(100)
    expect(bigPayload).toMatch(/^[A-Za-z0-9_-]+={0,2}$/)
  })

  it('builds valid urls for https public and local http servers and validates templates/types', () => {
    const pub = buildKrokiUrl('https://kroki.io/{type}/svg/{payload}', 'PlantUML', 'A->B', deflateFn)
    expect(pub.ok).toBe(true)
    if (pub.ok) expect(pub.url.startsWith('https://kroki.io/plantuml/svg/')).toBe(true)

    const local = buildKrokiUrl('http://localhost:8000/{type}/svg/{payload}', 'mermaid', 'graph TD', deflateFn)
    expect(local.ok).toBe(true)

    expect(buildKrokiUrl('ftp://bad/{type}/{payload}', 'd2', 'x', deflateFn)).toEqual({ ok: false, reason: 'template' })
    expect(buildKrokiUrl('https://kroki.io/svg', 'd2', 'x', deflateFn)).toEqual({ ok: false, reason: 'template' })
    expect(buildKrokiUrl('https://kroki.io/{type}/svg/{payload}', 'bad type!', 'x', deflateFn)).toEqual({ ok: false, reason: 'type' })
  })

  it('parses ```kroki fences and --kroki-- first-line markers without newline duplication bug', () => {
    expect(parseKrokiToken({ info: 'kroki', content: 'plantuml\nA -> B\nB -> C' })).toEqual({
      type: 'plantuml',
      code: 'A -> B\nB -> C',
      attrs: undefined,
    })
    expect(parseKrokiToken({ info: 'js', content: '// --kroki-- wavedrom\n{ signal: [] }' })).toEqual({
      type: 'wavedrom',
      code: '{ signal: [] }',
      attrs: undefined,
    })
    // 只有类型名、没有正文的单行块应回退普通渲染，不把类型名重复拼进正文
    expect(parseKrokiToken({ info: 'kroki', content: 'plantuml' })).toBeNull()
    expect(parseKrokiToken({ info: 'js', content: 'console.log(1)' })).toBeNull()
    expect(parseKrokiToken({ info: 'js', content: '' })).toBeNull()
  })

  it('LRU cache evicts oldest entries and refreshes recency on get', () => {
    const cache = new SimpleLruCache<number>(2)
    cache.set('a', 1)
    cache.set('b', 2)
    expect(cache.get('a')).toBe(1)
    cache.set('c', 3)
    expect(cache.size).toBe(2)
    expect(cache.get('b')).toBeUndefined()
    expect(cache.get('a')).toBe(1)
    expect(cache.get('c')).toBe(3)
  })
})
