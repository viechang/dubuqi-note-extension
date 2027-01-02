import { getExtensionBasePath } from './host'
import type { HostCtx } from './host'
import type { MarkmapLinksApi, MarkmapWikiLinksApi } from './markmap-core'

/**
 * 生成嵌入页 HTML（在宿主 `/embed/` 装载器中解析）。
 *
 * CSP 契约（`/embed/` 强制 `script-src 'self'`、`connect-src 'self'`、`font-src 'self' data:`）：
 * - 所有脚本、样式、KaTeX 字体均为扩展同源本地资源；
 * - 只含外链 `<script src>`，零内联脚本、零 `javascript:`；
 * - 不调用 `transformer.getAssets()` / `loadJS`（上游默认资产含 jsdelivr CDN 的 KaTeX/hljs/webfontloader
 *   以及需要内联执行的 `iife` WebFontConfig 脚本，在严格 CSP 下会违规或报错）；公式与高亮均在 transform 阶段
 *   由 `markmap-lib` 生成 HTML，这里预置本地 `katex.min.css`（含本地 woff2 字体）与本地 highlight 主题 CSS 即可完整呈现；
 * - 末尾追加外链 `markmap-ready.js`：由 `/embed/` 装载器顺序 await 外链脚本加载完成后才执行，
 *   因此 `window.__markmapReady` / `markmap-ready` 事件是比 `iframe.onload` 更可靠的就绪信号。
 */
export function buildHTML (): string {
  const baseUrl = getExtensionBasePath(__EXTENSION_ID__)

  return `
    <link rel="stylesheet" href="${baseUrl}/dist/markmap-toolbar.css">
    <link rel="stylesheet" href="${baseUrl}/dist/katex/katex.min.css">
    <link rel="stylesheet" href="${baseUrl}/dist/highlight-markmap.css">
    <style>
      html, body {
        padding: 0;
        margin: 0;
        background: #fff;
      }
      #markmap {
        width: 100%;
        height: 100vh;
        display: block;
      }
      .mm-toolbar {
        opacity: 0;
        transition: opacity .12s;
      }
      body:hover .mm-toolbar {
        opacity: 1;
      }
    </style>

    <svg xmlns="http://www.w3.org/2000/svg" id="markmap" role="img" aria-label="Markmap"></svg>
    <script src="${baseUrl}/dist/d3.min.js"></script>
    <script src="${baseUrl}/dist/markmap-view.js"></script>
    <script src="${baseUrl}/dist/katex/katex.min.js"></script>
    <script src="${baseUrl}/dist/highlight.min.js"></script>
    <script src="${baseUrl}/dist/markmap-lib.iife.js"></script>
    <script src="${baseUrl}/dist/markmap-toolbar.js"></script>
    <script src="${baseUrl}/dist/markmap-ready.js"></script>
    `
}

export interface ReadyPollToken {
  cancelled: boolean
}

/**
 * 轮询等待外链库脚本全部就绪（兼容 markmap-ready 事件早于监听器挂载的情况，以及 onload 早于外链脚本的情况）。
 * 纯逻辑（注入 window 与 sleep 函数，方便单测）。
 */
export async function waitForMarkmapReady (
  win: Window,
  token: ReadyPollToken,
  sleep: (ms: number) => Promise<void> = (ms) => new Promise(resolve => setTimeout(resolve, ms)),
  timeoutMs = 15000,
  intervalMs = 60,
): Promise<boolean> {
  const started = Date.now()
  while (!token.cancelled) {
    try {
      const w = win as Window & {
        __markmapReady?: boolean
        markmap?: { Markmap?: unknown, Transformer?: unknown }
        katex?: { renderToString?: unknown }
      }
      const ready = w.__markmapReady &&
        !!w.markmap?.Markmap &&
        !!w.markmap?.Transformer &&
        !!w.katex?.renderToString &&
        !!w.document?.getElementById('markmap')
      if (ready) return true
    } catch {
      // 子窗口导航切换中短暂不可访问，下一轮重试
    }
    if (Date.now() - started >= timeoutMs) return false
    await sleep(intervalMs)
  }
  return false
}

/** 延迟获取内置 markdown-link 插件 API，避免扩展加载顺序导致模块顶层拿到 undefined。 */
export function getLinkApi (ctx: HostCtx): MarkmapLinksApi | undefined {
  const api = ctx.getPluginApi<Partial<MarkmapLinksApi> | undefined>('markdown-link')
  if (api && typeof api.mdRuleConvertLink === 'function' && typeof api.htmlHandleLink === 'function') {
    return { mdRuleConvertLink: api.mdRuleConvertLink, htmlHandleLink: api.htmlHandleLink }
  }
  return undefined
}

export function getWikiLinksApi (ctx: HostCtx): MarkmapWikiLinksApi | undefined {
  const api = ctx.getPluginApi<Partial<MarkmapWikiLinksApi> | undefined>('markdown-wiki-links')
  if (api && typeof api.mdRuleWikiLinks === 'function') {
    return { mdRuleWikiLinks: api.mdRuleWikiLinks }
  }
  return undefined
}

/** 用 XMLSerializer 生成良构 SVG XML（自动自闭合标签），并内联 markmap 全局样式供离线 PNG 光栅化使用。 */
export function serializeSvgForExport (svgNode: SVGSVGElement, globalCssText: string): string {
  const clone = svgNode.cloneNode(true) as SVGSVGElement
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
  clone.removeAttribute('id')

  if (globalCssText.trim()) {
    const styleText = globalCssText.includes('<style')
      ? globalCssText
      : `<style>${globalCssText}</style>`
    const styleDoc = new DOMParser().parseFromString(styleText, 'text/xml')
    const styleEl = styleDoc.documentElement
    if (styleEl) {
      const imported = clone.ownerDocument.importNode(styleEl, true)
      clone.insertBefore(imported, clone.firstChild)
    }
  }

  return new XMLSerializer().serializeToString(clone)
}
