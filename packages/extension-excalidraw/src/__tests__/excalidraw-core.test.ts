import { describe, expect, it } from 'vitest'
import {
  buildHandwritingCss,
  buildInitialExcalidrawSvg,
  extractLibraryItems,
  isExcalidrawFilePath,
  isValidEmbeddableLink,
  openDocWithCustomEditor,
  sanitizeFontFamily,
  stripBase64DataUrlPrefix,
} from '../excalidraw-core'

describe('excalidraw-core helpers', () => {
  it('matches supported extensions case-insensitively', () => {
    expect(isExcalidrawFilePath('/a/b.EXCALIDRAW')).toBe(true)
    expect(isExcalidrawFilePath('/a/b.excalidraw.SVG')).toBe(true)
    expect(isExcalidrawFilePath('/a/b.excalidraw.png')).toBe(true)
    expect(isExcalidrawFilePath('/a/b.png')).toBe(false)
  })

  it('allows only https external embeddable links', () => {
    expect(isValidEmbeddableLink('https://example.com/img.png', 'https://app.local')).toBe(true)
    expect(isValidEmbeddableLink('http://example.com/img.png', 'http://app.local')).toBe(false)
    expect(isValidEmbeddableLink('https://app.local/img.png', 'https://app.local')).toBe(false)
    expect(isValidEmbeddableLink('javascript:alert(1)', 'https://app.local')).toBe(false)
    expect(isValidEmbeddableLink('not a url', 'https://app.local')).toBe(false)
  })

  it('sanitizes font family strings against CSS injection', () => {
    expect(sanitizeFontFamily("Comic Sans MS'; color:red; }")).toBe('Comic Sans MS color:red')
    expect(buildHandwritingCss('Comic Sans MS')).toContain("font-family: 'Excalifont'; src: local('Comic Sans MS');")
    expect(buildHandwritingCss('')).toBe('')
    expect(sanitizeFontFamily(123)).toBe('')
  })

  it('initial SVG has zero external font or CDN references', () => {
    const svg = buildInitialExcalidrawSvg()
    expect(svg).not.toContain('unpkg.com')
    expect(svg).not.toContain('jsdelivr')
    expect(svg).not.toContain('@font-face')
  })

  it('extracts library items from array or legacy object wrapper and strips data url prefix', () => {
    const arr = [{ id: 'lib1' }]
    expect(extractLibraryItems(arr)).toEqual(arr)
    expect(extractLibraryItems({ libraryItems: arr })).toEqual(arr)
    expect(extractLibraryItems({ broken: 1 })).toEqual([])
    expect(stripBase64DataUrlPrefix('data:image/png;base64,AA\nBB')).toBe('AABB')
    expect(stripBase64DataUrlPrefix('AA\nBB')).toBe('AABB')
  })

  it('openDocWithCustomEditor awaits switchDoc before switchEditor and skips if cancelled', async () => {
    const order: string[] = []
    let current: { repo: string, path: string } | null = { repo: 'r', path: '/old.md' }
    const ok = await openDocWithCustomEditor({
      switchDoc: async f => { order.push('switchDoc'); await Promise.resolve(); current = { repo: f.repo, path: f.path }; order.push('switched') },
      getCurrentFile: () => current,
      switchEditor: name => { order.push('switchEditor:' + name) },
    }, { repo: 'r', path: '/a.excalidraw' }, 'excalidraw')
    expect(ok).toBe(true)
    expect(order).toEqual(['switchDoc', 'switched', 'switchEditor:excalidraw'])

    const cancelled = await openDocWithCustomEditor({
      switchDoc: async () => {},
      getCurrentFile: () => current,
      switchEditor: name => { order.push('should-not:' + name) },
    }, { repo: 'r', path: '/other.excalidraw' }, 'excalidraw')
    expect(cancelled).toBe(false)
    expect(order).not.toContain('should-not:excalidraw')
  });
})
