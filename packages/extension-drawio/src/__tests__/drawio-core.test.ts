import { describe, expect, it } from 'vitest'
import {
  buildViewerHtml,
  clampDrawioPageIndex,
  decodeSvgExportPayload,
  escapeHtmlAttr,
  isDrawioFilePath,
  normalizePngBase64Payload,
  openDocWithCustomEditor,
  resolveDrawioViewerSource,
} from '../drawio-core'

describe('drawio-core helpers', () => {
  it('matches drawio file suffixes case-insensitively in correct priority', () => {
    expect(isDrawioFilePath('/a/b.DRAWIO')).toBe(true)
    expect(isDrawioFilePath('/a/b.drawio.SVG')).toBe(true)
    expect(isDrawioFilePath('/a/b.Drawio.Png')).toBe(true)
    expect(isDrawioFilePath('/a/b.svg')).toBe(false)
    expect(isDrawioFilePath('/a/b.drawio.txt')).toBe(false)
  })

  it('resolves mxfile from plain xml or drawio svg content attribute', () => {
    expect(resolveDrawioViewerSource('<mxfile><diagram/></mxfile>')).toEqual({ kind: 'xml', value: '<mxfile><diagram/></mxfile>' })
    const inner = '<mxfile a="1"><diagram name="P"/></mxfile>'
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" content="${escapeHtmlAttr(inner).replace(/&lt;/g, '&lt;').replace(/&gt;/g, '&gt;').replace(/"/g, '&quot;')}"></svg>`
    const resolved = resolveDrawioViewerSource(svg)
    expect(resolved.kind).toBe('xml')
    expect(resolved.value).toBe(inner)
  })

  it('clamps page index safely and escapes html attribute JSON', () => {
    expect(clampDrawioPageIndex(1)).toBe(0)
    expect(clampDrawioPageIndex(0)).toBe(0)
    expect(clampDrawioPageIndex(3)).toBe(2)
    expect(clampDrawioPageIndex('abc')).toBe(0)
    const html = buildViewerHtml('/extensions/test', { xml: '<mxfile a="1">"q"</mxfile>', page: 0 })
    expect(html).toContain('drawio-boot.js')
    expect(html).not.toContain('viewer.diagrams.net')
    // data-mxgraph 属性内 JSON 的引号必须转义为 &quot;
    expect(html).toContain('&quot;xml&quot;')
    expect(html).not.toContain('data-mxgraph="{"')
  })

  it('decodes SVG export payloads in all three formats and normalizes PNG base64', () => {
    const rawSvg = '<svg xmlns="http://www.w3.org/2000/svg"><rect width="10" height="10"/></svg>'
    expect(decodeSvgExportPayload(rawSvg)).toBe(rawSvg)
    const b64 = btoa(unescape(encodeURIComponent(rawSvg)))
    expect(decodeSvgExportPayload(`data:image/svg+xml;base64,${b64}`)).toBe(rawSvg)
    expect(decodeSvgExportPayload(b64)).toBe(rawSvg)
    expect(normalizePngBase64Payload('data:image/png;base64,AAAA\n')).toBe('AAAA')
  })

  it('openDocWithCustomEditor awaits switchDoc before switchEditor and skips if cancelled', async () => {
    const order: string[] = []
    let current: { repo: string, path: string } | null = { repo: 'r', path: '/old.md' }
    const ok = await openDocWithCustomEditor({
      switchDoc: async f => { order.push('switchDoc'); await Promise.resolve(); current = { repo: f.repo, path: f.path }; order.push('switched') },
      getCurrentFile: () => current,
      switchEditor: name => { order.push('switchEditor:' + name) },
    }, { repo: 'r', path: '/a.drawio' }, 'drawio')
    expect(ok).toBe(true)
    expect(order).toEqual(['switchDoc', 'switched', 'switchEditor:drawio'])

    const cancelled = await openDocWithCustomEditor({
      switchDoc: async () => {},
      getCurrentFile: () => current,
      switchEditor: name => { order.push('should-not:' + name) },
    }, { repo: 'r', path: '/other.drawio' }, 'drawio')
    expect(cancelled).toBe(false)
    expect(order).not.toContain('should-not:drawio')
  });
})
