import { registerPlugin, wrapMarkdownRule } from './host'
import type { Component } from 'vue'
import MarkmapPreviewer from './MarkmapPreviewer.vue'
import MarkmapPreview from './MarkmapPreview.vue'
import { extractMarkmapListSource } from './markmap-core'
import { createMarkmapI18n } from './i18n'

const extensionId = __EXTENSION_ID__

registerPlugin({
  name: extensionId,
  register (ctx) {
    const i18n = createMarkmapI18n(ctx)
    const { h } = ctx.lib.vue

    ctx.view.registerPreviewer({
      name: 'Markmap',
      component: MarkmapPreviewer,
    })

    ctx.markdown.registerPlugin((md) => {
      wrapMarkdownRule(md, 'fence', ({ tokens, idx, env, fallback }) => {
        const token = tokens[idx]
        const info = (token.info || '').trim().split(/\s+/)[0]
        if (info === 'markmap') {
          const source = token.content.trim()
          return h(MarkmapPreview as Component, { source, file: env?.file, fence: true })
        }
        return fallback()
      })

      wrapMarkdownRule(md, 'bullet_list_open', ({ tokens, idx, env, fallback }) => {
        const token = tokens[idx]
        const nextToken = tokens[idx + 1]
        if (token.map && nextToken && String(nextToken.attrGet('class') || '').includes('markmap')) {
          const content = extractMarkmapListSource(env?.source, env?.bMarks, token.map as [number, number])
          if (content) {
            return h(MarkmapPreview as Component, { source: content, file: env?.file, fence: true })
          }
        }
        return fallback()
      })
    })

    ctx.editor.tapMarkdownMonarchLanguage?.((mdLanguage) => {
      if (mdLanguage?.tokenizer && Array.isArray(mdLanguage.tokenizer.root)) {
        mdLanguage.tokenizer.root.unshift([
          /^\s*```\s*markmap.*$/,
          { token: 'string', next: '@codeblockgh', nextEmbedded: 'js' },
        ])
      }
    })

    ctx.editor.tapSimpleCompletionItems((items) => {
      /* eslint-disable no-template-curly-in-string */
      // 在补全触发当下求值 i18n.t，语言切换后补全标签自动跟随新语言
      items.push(
        { language: 'markdown', label: i18n.t('completion-list'), insertText: '+ ${1:Subject}{.markmap}\n    + ${2:Topic}\n', block: true },
        { language: 'markdown', label: i18n.t('completion-fence'), insertText: '```markmap\n+ ${1:Subject}\n    + ${2:Topic}\n```\n', block: true },
      )
    })
  },
})
