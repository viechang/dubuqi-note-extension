import { ctx, getExtensionBasePath } from '@yank-note/runtime-api'

const extensionId = __EXTENSION_ID__

const logger = ctx.utils.getLogger(extensionId)

export const i18n = ctx.i18n.createI18n({
  en: {
    present: 'Present with Reveal.js',
    print: 'Print with Reveal.js',
    'export-html': 'Export HTML',
    fullscreen: 'Fullscreen',
    'reload-current': 'Reload (Keep Current Slide)',
  },
  'zh-CN': {
    present: '使用 Reveal.js 演示',
    print: '使用 Reveal.js 打印',
    'export-html': '导出 HTML',
    fullscreen: '全屏',
    'reload-current': '重载 (保持当前页)',
  },
  'zh-TW': {
    present: '使用 Reveal.js 簡報',
    print: '使用 Reveal.js 列印',
    'export-html': '匯出 HTML',
    fullscreen: '全螢幕',
    'reload-current': '重新載入（保持目前頁面）',
  },
  ru: {
    present: 'Показать презентацию Reveal.js',
    print: 'Печать презентации Reveal.js',
    'export-html': 'Экспорт в HTML',
    fullscreen: 'Полный экран',
    'reload-current': 'Обновить (сохранить текущий слайд)',
  },
})

export function getOpts () {
  return ctx.view.getRenderEnv()?.attributes?.revealJsOpts || {}
}

const DEFAULT_STYLE_ID = 'reveal-dubuqi-default-style'
const DEFAULT_STYLE_TEXT = '.reveal .slides { text-align: left; }'

/**
 * 构建 Reveal 嵌入页 HTML。
 *
 * P3 严格 CSP 约束（`script-src 'self'` 且无 `unsafe-inline`）：
 * - 只保留同源外链脚本，不含任何内联 `<script>` 或内联事件属性；
 * - 不加载 Reveal 官方 math 插件（其默认从 jsdelivr CDN 动态拉 KaTeX/MathJax，会被 `script-src 'self'` 拦截）。
 *   公式已由内核 Markdown KaTeX 预渲染为 `.katex` HTML，随 `getContentHtml()` 一并进入幻灯片；
 * - 初始化由父窗口统一调 `processReveal` 完成（预览与演示/新窗口共用一条初始化链）。
 */
export function buildHTML (theme: string) {
  const baseUrl = getExtensionBasePath(extensionId)

  return `
        <link rel="stylesheet" href="${baseUrl}/dist/reset.css">
        <link rel="stylesheet" href="${baseUrl}/dist/reveal.css">
        <link rel="stylesheet" href="${baseUrl}/dist/theme/${theme}.css">
        <link rel="stylesheet" href="${baseUrl}/dist/plugin/highlight/monokai.css">
        <style id="${DEFAULT_STYLE_ID}">${DEFAULT_STYLE_TEXT}</style>

        <div class="reveal">
          <div id="reveal-slides" class="slides"></div>
        </div>

        <script src="${baseUrl}/dist/reveal.js"></script>
        <script src="${baseUrl}/dist/plugin/highlight.js"></script>
      `
}

export function getContentHtml (forExport = false) {
  return ctx.view.getContentHtml({
    useRemoteSrcOfLocalImage: !forExport,
    inlineLocalImage: forExport,
    includeStyle: true,
  })
}

function escapeHtml (value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function escapeStyle (value: string) {
  return value.replace(/<\/style/gi, '<\\/style')
}

function escapeScript (value: string) {
  return value.replace(/<\/script/gi, '<\\/script')
}

async function readAssetText (path: string) {
  const baseUrl = getExtensionBasePath(extensionId)
  const res = await fetch(`${baseUrl}/${path}`)
  if (!res.ok) {
    throw new Error(`Failed to read asset: ${path}`)
  }
  return res.text()
}

function getFileName (ext: string) {
  const name = ctx.store.state.currentFile?.name || 'reveal'
  const oldExt = ctx.utils.path.extname(name)
  return `${ctx.utils.path.basename(name, oldExt)}.${ext}`
}

// ---------------------------------------------------------------------------
// Auto split / auto fit (Dubuqi Note additions)
// ---------------------------------------------------------------------------

const AUTO_SPLIT_HEADING_LEVELS = [2, 3, 4, 5, 6]
const AUTO_SPLIT_MAX_AVERAGE_LENGTH = 1400
const AUTO_SPLIT_MAX_SECTION_LENGTH = 1100
const AUTO_SPLIT_CHUNK_LENGTH = 650

function isIgnorableNode (node: Node): boolean {
  return node.nodeType === Node.COMMENT_NODE ||
    (node.nodeType === Node.TEXT_NODE && !node.textContent?.trim())
}

function isElementNode (node: Node): node is HTMLElement {
  return node.nodeType === Node.ELEMENT_NODE
}

function isSectionElement (node: Node): node is HTMLElement {
  return isElementNode(node) && node.tagName === 'SECTION'
}

function getTextLength (nodes: Node[]): number {
  return nodes.reduce((total, node) => total + (node.textContent?.replace(/\s+/g, '').length || 0), 0)
}

function getHeadingLevel (node: Node): number {
  if (!isElementNode(node)) return 0
  const match = node.tagName.match(/^H([1-6])$/)
  return match ? Number(match[1]) : 0
}

function splitByHeadingLevel (nodes: Node[], level: number): Node[][] {
  const groups: Node[][] = []
  let current: Node[] = []

  for (const node of nodes) {
    const headingLevel = getHeadingLevel(node)
    const shouldSplit = level <= 1 ? headingLevel === 1 : headingLevel >= 2 && headingLevel <= level
    if (shouldSplit && current.length > 0) {
      groups.push(current)
      current = []
    }
    current.push(node)
  }

  if (current.length > 0) groups.push(current)
  return groups
}

function getAutoFitFontSize (length: number): string {
  if (length <= 150) return ''
  if (length <= 280) return '0.85em'
  if (length <= 450) return '0.72em'
  if (length <= 650) return '0.6em'
  if (length <= 900) return '0.5em'
  if (length <= 1300) return '0.42em'
  if (length <= 1800) return '0.35em'
  if (length <= 2400) return '0.3em'
  return '0.26em'
}

function createSection (nodes: Node[], autoFit: boolean): HTMLElement {
  const section = document.createElement('section')
  nodes.forEach(node => section.appendChild(node))

  if (autoFit) {
    section.dataset.autoFit = 'true'
    const fontSize = getAutoFitFontSize(getTextLength(nodes))
    if (fontSize) section.style.fontSize = fontSize
  }

  return section
}

function splitOversizedSection (section: HTMLElement, autoFit: boolean): HTMLElement[] {
  const nodes = Array.from(section.childNodes).filter(node => !isIgnorableNode(node))
  if (getTextLength(nodes) <= AUTO_SPLIT_MAX_SECTION_LENGTH) return [section]

  const chunks: HTMLElement[] = []
  let current: Node[] = []
  let currentLength = 0

  for (const node of nodes) {
    const length = getTextLength([node])
    if (current.length > 0 && currentLength + length > AUTO_SPLIT_CHUNK_LENGTH) {
      chunks.push(createSection(current, autoFit))
      current = []
      currentLength = 0
    }
    current.push(node)
    currentLength += length
  }

  if (current.length > 0) chunks.push(createSection(current, autoFit))
  return chunks.length > 0 ? chunks : [section]
}

function parseAutoSplitLevel (value: unknown): number | null | undefined {
  if (value === false || value === null) return null
  if (value !== undefined && value !== '' && value !== 'auto') {
    if (typeof value === 'number') {
      return value >= 1 && value <= 6 ? value : undefined
    }
    if (typeof value === 'string') {
      const match = value.trim().match(/^h?([1-6])$/i)
      return match ? Number(match[1]) : undefined
    }
  }
  return undefined
}

function detectAutoSplitLevel (nodes: Node[]): number | null {
  for (const level of AUTO_SPLIT_HEADING_LEVELS) {
    const groups = splitByHeadingLevel(nodes, level)
    if (groups.length >= 2 && getTextLength(nodes) / groups.length <= AUTO_SPLIT_MAX_AVERAGE_LENGTH) {
      return level
    }
  }
  return null
}

export function renderSlides (content: string, opts: Record<string, any> = {}): string {
  const container = document.createElement('div')
  container.innerHTML = content

  let root: HTMLElement = container
  if (container.children.length === 1) {
    const first = container.firstElementChild
    if (first && (
      first.tagName === 'ARTICLE' ||
      first.classList.contains('markdown-body') ||
      first.classList.contains('markdown-view')
    )) {
      root = first as HTMLElement
    }
  }

  const nodes = Array.from(root.childNodes).filter(node => !isIgnorableNode(node))
  if (nodes.length === 0) {
    root.replaceChildren()
    return ''
  }

  const hasExplicitSections = nodes.some(isSectionElement)
  const fragment = document.createDocumentFragment()

  if (hasExplicitSections) {
    let buffer: Node[] = []
    const flush = () => {
      if (buffer.length > 0) {
        fragment.appendChild(createSection(buffer, false))
        buffer = []
      }
    }
    for (const node of nodes) {
      if (isSectionElement(node)) {
        flush()
        fragment.appendChild(node)
      } else {
        buffer.push(node)
      }
    }
    flush()
  } else {
    const explicitLevel = parseAutoSplitLevel(opts.autoSplitLevel)
    const autoFit = opts.autoFit !== false
    const splitLevel = explicitLevel === null ? null : explicitLevel || detectAutoSplitLevel(nodes)

    if (splitLevel) {
      for (const group of splitByHeadingLevel(nodes, splitLevel)) {
        for (const section of splitOversizedSection(createSection(group, autoFit), autoFit)) {
          fragment.appendChild(section)
        }
      }
    } else {
      fragment.appendChild(createSection(nodes, autoFit))
    }
  }

  root.replaceChildren(fragment)
  return root === container ? container.innerHTML : root.innerHTML
}

function renderSlidesInWindow (win: Window, opts: Record<string, any>, content: string): boolean {
  const slides = win.document.getElementById('reveal-slides')
  if (!slides) return false
  slides.innerHTML = renderSlides(content, opts)
  return true
}

function ensureDefaultStyle (win: Window) {
  const doc = win.document
  if (doc.getElementById(DEFAULT_STYLE_ID)) return
  const style = doc.createElement('style')
  style.id = DEFAULT_STYLE_ID
  style.textContent = DEFAULT_STYLE_TEXT
  ;(doc.body || doc.head).appendChild(style)
}

function fitAutoFontSize (win: Window) {
  const Reveal = (win as any).Reveal
  const slides = win.document.getElementById('reveal-slides')
  if (!Reveal || !slides) return

  const config = Reveal.getConfig?.() || {}
  const width = Number(config.width) || 960
  const height = Number(config.height) || 700
  const sections = Array.from(slides.children).filter(
    (element): element is HTMLElement => element.tagName === 'SECTION' && element.dataset.autoFit === 'true'
  )

  for (const section of sections) {
    const wasHidden = section.hasAttribute('hidden')
    const prevDisplay = section.style.display
    const prevVisibility = section.style.visibility

    section.removeAttribute('hidden')
    section.style.display = 'block'
    section.style.visibility = 'hidden'
    section.style.fontSize = ''

    const baseSize = Number.parseFloat(win.getComputedStyle(section).fontSize) || 42
    let size = baseSize
    let iterations = 0

    while (iterations < 8) {
      const contentHeight = Math.max(section.scrollHeight, section.offsetHeight)
      const overflowWidth = Math.max(0, section.scrollWidth - section.clientWidth)
      if (contentHeight <= 0.96 * height && overflowWidth <= 1) break

      const heightRatio = (0.93 * height) / Math.max(contentHeight, 1)
      const widthRatio = overflowWidth > 1 ? (0.97 * width) / Math.max(section.scrollWidth, 1) : 1
      const ratio = Math.min(heightRatio, widthRatio)
      const nextSize = Math.max(9, Math.min(0.9 * size, size * Math.max(0.45, ratio)))
      if (nextSize >= size - 0.2) break

      size = nextSize
      section.style.fontSize = `${size}px`
      iterations++
    }

    if (size >= baseSize - 0.5) section.style.fontSize = ''
    if (wasHidden) section.setAttribute('hidden', '')
    section.style.display = prevDisplay
    section.style.visibility = prevVisibility
  }
}

const pendingContents = new WeakMap<Window, string>()

export async function buildStandaloneHTML () {
  const title = ctx.store.state.currentFile?.name || 'Reveal.js'
  const opts = getOpts()
  const theme = opts.theme || 'black'
  const slidesHtml = renderSlides(await getContentHtml(true), opts)

  const themeCss = await readAssetText(`dist/theme/${theme}.css`).catch(() => readAssetText('dist/theme/black.css'))
  const [
    resetCss,
    revealCss,
    highlightCss,
    revealJs,
    highlightJs,
  ] = await Promise.all([
    readAssetText('dist/reset.css'),
    readAssetText('dist/reveal.css'),
    readAssetText('dist/plugin/highlight/monokai.css'),
    readAssetText('dist/reveal.js'),
    readAssetText('dist/plugin/highlight.js'),
  ])

  const revealOpts = {
    hash: true,
    controls: true,
    center: false,
    ...opts,
  }
  const revealOptsJson = JSON.stringify(revealOpts)

  return `<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="generator" content="Dubuqi Note Reveal.js">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)}</title>
  <style>
${escapeStyle(resetCss)}
${escapeStyle(revealCss)}
${escapeStyle(themeCss)}
${escapeStyle(highlightCss)}
  </style>
  <style id="${DEFAULT_STYLE_ID}">
    .reveal .slides {
      text-align: left;
    }
  </style>
  <style id="reveal-custom-style">
${escapeStyle(opts.customStyle || '')}
  </style>
</head>
<body style="min-height: 100vh;">
  <style>
    html,
    body {
      min-height: 100vh;
    }

    .reveal {
      min-height: 100vh;
      height: 100vh;
    }
  </style>
  <div class="reveal">
    <div class="slides">
${slidesHtml}
    </div>
  </div>
  <script>
${escapeScript(revealJs)}
  </script>
  <script>
${escapeScript(highlightJs)}
  </script>
  <script>
    const revealOptions = ${escapeScript(revealOptsJson)};
    revealOptions.plugins = [RevealHighlight];
    Reveal.initialize(revealOptions);
  </script>
</body>
</html>`
}

export async function exportHTML () {
  const html = await buildStandaloneHTML()
  ctx.utils.downloadContent(getFileName('html'), html, 'text/html')
}

export function getState (win: Window) {
  const Reveal = (win.window as any).Reveal
  return Reveal.getState()
}

export async function processReveal (win: Window, opts: Record<string, any>, contentHtml: string | Promise<string>, init: boolean, state?: any) {
  const content = await contentHtml
  const Reveal = (win.window as any).Reveal

  if (!Reveal) {
    logger.warn('Reveal is not available in the target window')
    return
  }

  if (init) {
    pendingContents.delete(win)
    renderSlidesInWindow(win, opts, content)

    const RevealHighlight = (win.window as any).RevealHighlight
    await Reveal.initialize({
      hash: true,
      controls: true,
      center: false,
      ...opts,
      // 仅使用本地打包的 highlight 插件；不加载 math 插件避免从 CDN 拉脚本/CSS（公式已由内核 KaTeX 预渲染）。
      plugins: [typeof RevealHighlight === 'function' ? RevealHighlight : undefined].filter(Boolean)
    })

    const style = win.window.document.createElement('style')
    style.id = 'reveal-custom-style'
    style.innerHTML = opts.customStyle || ''
    win.window.document.head.appendChild(style)
    ensureDefaultStyle(win.window)

    const pending = pendingContents.get(win)
    if (pending !== undefined) {
      pendingContents.delete(win)
      renderSlidesInWindow(win, opts, pending)
      Reveal.sync()
    }

    fitAutoFontSize(win.window)

    if (state && Number.isInteger(state.indexh)) {
      Reveal.slide(state.indexh, state.indexv, state.indexf)
    }
    Reveal.layout?.()
    return
  }

  // `Reveal.initialize()` is async. If a refresh arrives before it finishes,
  // keep the latest content and apply it once initialization completes.
  if (typeof Reveal.isReady === 'function' && !Reveal.isReady()) {
    pendingContents.set(win, content)
    return
  }

  if (!renderSlidesInWindow(win, opts, content)) return

  const currentState = Reveal.getState()
  Reveal.sync()
  fitAutoFontSize(win.window)
  if (currentState && Number.isInteger(currentState.indexh)) {
    Reveal.slide(currentState.indexh, currentState.indexv, currentState.indexf)
  }
  Reveal.layout?.()

  const RevealHighlight = (win.window as any).RevealHighlight
  if (typeof RevealHighlight === 'function') {
    RevealHighlight().init({
      getConfig: () => Reveal.getConfig(),
      getRevealElement: () => Reveal.getRevealElement(),
      on: () => 0, // noop
    })
  }

  const style = win.window.document.getElementById('reveal-custom-style')
  if (style) {
    style.innerHTML = opts.customStyle || ''
  }
}

export async function present (print = false) {
  if (!ctx.getPremium()) {
    ctx.ui.useToast().show('info', ctx.i18n.t('premium.need-purchase', extensionId))
    ctx.showPremium()
    throw new Error('Extension requires premium')
  }

  const htmlTitle = ctx.store.state.currentFile?.name || 'Reveal.js'
  const opts = getOpts()
  const theme = opts.theme || 'black'

  const html = buildHTML(theme)

  const url = new URL(location.origin + ctx.embed.buildSrc(html, htmlTitle))
  if (print) {
    url.searchParams.set('print-pdf', 'true')
  }

  const fileUri = ctx.doc.toUri(ctx.store.state.currentFile)

  const contentPromise = getContentHtml(print)

  const win = ctx.env.openWindow(url.toString(), '_blank', { alwaysOnTop: false }) as Window | null
  if (!win) {
    throw new Error('Failed to open window')
  }

  // 父窗口统一驱动初始化：等待子文档加载完成且外链 reveal.js / highlight.js 与幻灯片容器均已就绪。
  // 不再向子窗口注入 window.initReveal 全局函数，也不依赖内联 <script>（严格 CSP 会拦截内联脚本）。
  const waitWindowReady = async () => {
    const start = Date.now()
    while (Date.now() - start < 20000) {
      if (win.closed) {
        throw new Error('Reveal window closed before initialization')
      }
      try {
        const doc = win.document
        const childWin = win as unknown as Record<string, any>
        if (
          doc &&
          doc.readyState === 'complete' &&
          childWin.Reveal &&
          typeof childWin.Reveal.initialize === 'function' &&
          typeof childWin.RevealHighlight === 'function' &&
          doc.getElementById('reveal-slides')
        ) {
          return
        }
      } catch {
        // 子窗口导航切换期间短暂不可访问时忽略，稍后重试。
      }
      await new Promise(resolve => setTimeout(resolve, 100))
    }
    throw new Error('Timeout waiting for Reveal window readiness')
  }

  const doPrint = () => {
    setTimeout(() => {
      if (!win.closed) {
        win.window.print()
      }
    }, 1500)
  }

  try {
    await waitWindowReady()
    await processReveal(win, opts, contentPromise, true)
    if (print) {
      doPrint()
    }
  } catch (error) {
    logger.error('failed to initialize reveal window', error)
    if (!(win as unknown as { closed?: boolean }).closed) {
      ctx.ui.useToast().show('warning', String(error instanceof Error ? error.message : error), 5000)
    }
  }

  const refreshContent = async ({ doc }: { doc: Parameters<typeof ctx.doc.toUri>[0] }) => {
    if (win.closed) {
      logger.debug('remove hook')
      ctx.removeHook('DOC_SAVED', refreshContent)
      return
    }

    if (ctx.doc.toUri(doc) === fileUri) {
      logger.debug('refresh content', fileUri)
      try {
        await processReveal(win, opts, await getContentHtml(), false)
        if (print) {
          doPrint()
        }
      } catch (error) {
        logger.error('failed to refresh reveal window', error)
      }
    }
  }

  ctx.registerHook('DOC_SAVED', refreshContent)
  return win
}
