import type { MarkdownIt } from 'markdown-it'
import type { HostCtx } from './host'
import { wrapMarkdownRule } from './host'
import { parseKrokiToken } from './kroki-core'
import KrokiDiagram from './KrokiDiagram.vue'

/** 工厂形式注入 ctx，避免模块顶层绑定全局单例（便于测试与多上下文复用）。 */
export function createMarkdownItPlugin (ctx: HostCtx) {
  const { h } = ctx.lib.vue
  return (md: MarkdownIt) => {
    wrapMarkdownRule(md, 'fence', ({ tokens, idx, fallback }) => {
      const token = tokens[idx]
      const match = parseKrokiToken({ info: token.info, content: token.content, meta: token.meta })
      if (!match) return fallback()
      return h(KrokiDiagram, {
        type: match.type,
        code: match.code,
        attrs: match.attrs,
      })
    })
  }
}
