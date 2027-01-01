import { beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('@yank-note/runtime-api', () => {
  const calls = { initialize: 0, openWindow: 0, downloads: [] as string[], contentHtml: '<div class="markdown-body"><h2>First</h2><p><span class="katex">E=mc^2</span></p></div><div class="markdown-body"><h2>Second</h2><p>body</p></div>' }
  const fakeWindow: Record<string, unknown> = { closed: false }
  const ctx = {
    utils: {
      getLogger: () => ({ debug: () => {}, info: () => {}, warn: () => {}, error: () => {} }),
      downloadContent: (_name: string, html: string) => { calls.downloads.push(html) },
      path: { extname: (n: string) => '.md', basename: (n: string, e: string) => n.replace(e, '') },
    },
    i18n: {
      t: (k: string) => k,
      createI18n: () => ({ t: (k: string) => k }),
    },
    view: {
      getRenderEnv: () => ({ attributes: { revealJsOpts: { theme: 'black' } } }),
      getContentHtml: async () => calls.contentHtml,
    },
    store: { state: { currentFile: { repo: 'main', path: '/slides.md', name: 'slides.md' } } },
    doc: { toUri: (doc: { repo: string, path: string }) => `doc:${doc.repo}:${doc.path}` },
    env: { openWindow: () => { calls.openWindow++; return fakeWindow } },
    embed: { buildSrc: (html: string, title?: string) => `/embed/?title=${encodeURIComponent(title || '')}&html=${encodeURIComponent(html)}` },
    ui: { useToast: () => ({ show: () => {} }) },
    getPremium: () => true,
    showPremium: () => {},
    registerHook: () => {},
    removeHook: () => {},
    lib: {},
  }
  return {
    ctx,
    getExtensionBasePath: (id: string) => `/extensions/${id.replace(/\//g, '$')}`,
    __calls: calls,
    __fakeWindow: fakeWindow,
  }
})

const apiMod = await import('@yank-note/runtime-api') as unknown as {
  ctx: Record<string, any>,
  __calls: { initialize: number, openWindow: number, downloads: string[], contentHtml: string },
  __fakeWindow: Record<string, any>,
}
const { buildHTML, present, exportHTML } = await import('../helper')

function setupFakePopup () {
  const doc = document.implementation.createHTMLDocument('Reveal.js')
  Object.defineProperty(doc, 'readyState', { value: 'complete', configurable: true })
  doc.body.innerHTML = '<div class="reveal"><div id="reveal-slides" class="slides"></div></div>'
  const w = apiMod.__fakeWindow
  for (const k of Object.keys(w)) delete w[k]
  Object.assign(w, {
    closed: false,
    document: doc,
    print: () => {},
    close: () => { w.closed = true },
    Reveal: {
      initialize: async () => { apiMod.__calls.initialize++ },
      isReady: () => true,
      getState: () => ({ indexh: 0, indexv: 0, indexf: 0 }),
      slide: () => {},
      sync: () => {},
      layout: () => {},
      getConfig: () => ({}),
      getRevealElement: () => doc.querySelector('.reveal'),
    },
    RevealHighlight: () => ({ init: () => {} }),
  })
  w.window = w
  return doc
}

describe('reveal helper P3 CSP adaptation', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', async (url: string) => ({ ok: true, text: async () => String(url).endsWith('.css') ? '.reveal { color: #000; }' : 'window.__revealAssetLoaded = true;' }))
    apiMod.__calls.initialize = 0
    apiMod.__calls.openWindow = 0
    apiMod.__calls.downloads.length = 0
    apiMod.__calls.contentHtml = '<div class="markdown-body"><h2>First</h2><p><span class="katex">E=mc^2</span></p></div><div class="markdown-body"><h2>Second</h2><p>body</p></div>'
  })

  it('buildHTML has zero executable inline scripts and no remote math plugin', () => {
    const html = buildHTML('black')
    expect(html).toContain('/dist/reveal.js')
    expect(html).toContain('/dist/plugin/highlight.js')
    expect(html).not.toContain('dist/plugin/math.js')
    expect(html).not.toContain('initReveal')
    expect(html).not.toMatch(/<script(?![^>]*\bsrc=)[^>]*>/i)
  })

  it('present initializes child window from parent without inline script or initReveal global', async () => {
    const doc = setupFakePopup()
    await present(false)
    expect(apiMod.__calls.openWindow).toBe(1)
    expect(apiMod.__calls.initialize).toBe(1)
    expect(doc.querySelectorAll('.slides section').length).toBeGreaterThan(0)
    expect(doc.querySelector('.slides')?.innerHTML).toContain('katex')
    expect(apiMod.__fakeWindow.initReveal).toBeUndefined()
  }, 15_000)

  it('exported standalone HTML keeps rendered KaTeX and avoids RevealMath CDN loader', async () => {
    await exportHTML()
    expect(apiMod.__calls.downloads.length).toBe(1)
    const html = apiMod.__calls.downloads[0]
    expect(html).toContain('katex')
    expect(html).not.toContain('RevealMath')
    expect(html).not.toContain('math.js')
  })
})
