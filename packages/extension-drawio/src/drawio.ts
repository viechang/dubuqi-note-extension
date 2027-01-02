import type { MarkdownIt } from 'markdown-it'
import type { HostCtx } from './host'
import { wrapMarkdownRule } from './host'
import DrawioPreview from './DrawioPreview.vue'

/** 构建 drawio 的 Markdown 渲染规则（覆盖 xml --drawio--、```drawio、wiki.js ```diagram、link-type="drawio"）。 */
export function createDrawioMarkdownPlugin (ctx: HostCtx) {
  const { h } = ctx.lib.vue
  return (md: MarkdownIt) => {
    wrapMarkdownRule(md, 'fence', ({ tokens, idx, env, fallback }) => {
      const token = tokens[idx]
      const info = (token.info || '').trim().split(/\s+/)[0]
      const rawCode = token.content
      const code = rawCode.trim()
      const firstLine = code.split(/\n/)[0].trim()

      const isWikiDrawio = info === 'diagram'
      const isXmlMarker = info === 'xml' && firstLine.includes('--drawio--')
      const isDrawioFence = info === 'drawio'

      if (!isWikiDrawio && !isXmlMarker && !isDrawioFence) return fallback()

      let content = code
      if (isWikiDrawio && content && !content.startsWith('data:') && !content.startsWith('<')) {
        content = 'data:image/svg+xml;base64,' + content
      }

      const currentFile = env?.file
      return h(DrawioPreview, {
        content,
        repo: currentFile?.repo || '',
        path: currentFile?.path || '',
        name: currentFile?.name,
        page: 1,
        sourceMap: token.map || undefined,
      })
    })

    wrapMarkdownRule(md, 'link_open', ({ tokens, idx, fallback }) => {
      const token = tokens[idx]
      if (token.attrGet('link-type') !== 'drawio') return fallback()
      const url = token.attrGet('href')
      const href = typeof url === 'string' ? url : ''
      const nextToken = tokens[idx + 1]
      if (nextToken && nextToken.type === 'text') nextToken.content = ''
      return h(DrawioPreview, { content: href, repo: '', path: '', page: 1 })
    })
  }
}
