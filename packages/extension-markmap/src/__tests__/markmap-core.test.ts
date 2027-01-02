import { describe, expect, it } from 'vitest'
import { extractMarkmapListSource, isValidLocalAssetHref, scopeCssRules } from '../markmap-core'
import { buildHTML, waitForMarkmapReady } from '../helper'

describe('markmap-core', () => {
  it('extracts {.markmap} list source safely with missing bMarks', () => {
    const src = '+ Subject {.markmap}\n  + Topic A\n  + Topic B\n'
    const start = src.indexOf('Sub')
    void start
    // map[0]=0, map[1]=3 → bMarks 对应行偏移
    const bMarks = [0, src.indexOf('  + Topic A'), src.indexOf('  + Topic B'), src.length]
    const out = extractMarkmapListSource(src, bMarks, [0, 3])
    expect(out).toContain('Subject')
    expect(out).toContain('Topic B')
    expect(out).not.toContain('{.markmap}')
    expect(extractMarkmapListSource(undefined, bMarks, [0, 1])).toBe('')
    expect(extractMarkmapListSource(src, undefined, [0, 1])).toBe('')
    expect(extractMarkmapListSource(src, bMarks, null)).toBe('')
  })

  it('scopes highlight dark css rules under app-theme selector', () => {
    const css = '.hljs-keyword, .hljs-built_in { color: #c678dd; font-weight: bold; }'
    const scoped = scopeCssRules(css, 'html[app-theme="dark"]')
    expect(scoped).toContain('html[app-theme="dark"] .hljs-keyword')
    expect(scoped).toContain('html[app-theme="dark"] .hljs-built_in')
    expect(scoped).toContain('color: #c678dd;')
  })

  it('recognizes local-only asset hrefs', () => {
    expect(isValidLocalAssetHref('/extensions/x/dist/katex/katex.min.css')).toBe(true)
    expect(isValidLocalAssetHref('https://cdn.jsdelivr.net/npm/katex/dist/katex.min.css')).toBe(false)
    expect(isValidLocalAssetHref('http://localhost/x.css')).toBe(false)
  })

  it('buildHTML only references local external scripts/styles (no inline script, no CDN)', () => {
    const html = buildHTML()
    expect(html).not.toContain('cdn.jsdelivr.net')
    expect(html).not.toContain('unpkg.com')
    expect(html).not.toContain('javascript:')
    // 没有不带 src 的 script 标签
    expect(html.match(/<script(?![^>]*src=)[^>]*>/i)).toBeNull()
    expect(html.indexOf('katex.min.js')).toBeLessThan(html.indexOf('markmap-lib.iife.js'))
    // 本地 highlight.js 必须在 markmap-lib 之前加载，保证 window.hljs 存在、不触发 CDN autoload
    expect(html.indexOf('highlight.min.js')).toBeGreaterThan(0)
    expect(html.indexOf('highlight.min.js')).toBeLessThan(html.indexOf('markmap-lib.iife.js'))
    expect(html.indexOf('markmap-lib.iife.js')).toBeLessThan(html.indexOf('markmap-ready.js'))
  })
})

describe('waitForMarkmapReady', () => {
  it('resolves true once local libs and svg node become ready', async () => {
    let ticks = 0
    const fakeWin = {
      document: {
        getElementById: () => (ticks >= 2 ? {} : null),
      },
      __markmapReady: false as boolean | undefined,
      katex: { renderToString: () => '' },
      markmap: {} as { Markmap?: unknown, Transformer?: unknown },
    } as unknown as Window

    const token = { cancelled: false }
    const p = waitForMarkmapReady(fakeWin, token, async () => {
      ticks++
      if (ticks === 1) {
        ;(fakeWin as unknown as Record<string, unknown>).__markmapReady = true
        ;(fakeWin as unknown as Record<string, { markmap?: Record<string, unknown> }>).markmap = { Markmap: function () {}, Transformer: function () {} }
      }
    }, 1000, 1)

    expect(await p).toBe(true)
  })

  it('stops promptly when token cancelled', async () => {
    const token = { cancelled: true }
    expect(await waitForMarkmapReady({} as Window, token, async () => {}, 100, 1)).toBe(false)
  })
})
