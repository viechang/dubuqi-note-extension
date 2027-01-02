import { ctx } from '@yank-note/runtime-api'
import type { RenderEnv } from '@yank-note/runtime-api/types/types/renderer/types'
import type Markdown from '@yank-note/runtime-api/types/types/third-party/markdown-it'
import i18n from './i18n'
import { getEditorPath } from './lib'

interface AppletAttrs {
  [key: string]: unknown
}

const APPLET_ALLOWED_ATTRS = new Set(['title', 'aria-label', 'aria-describedby', 'role', 'tabindex'])

export function pickSafeAppletAttrs (attrs: unknown): Record<string, string> {
  const out: Record<string, string> = {}
  if (!attrs || typeof attrs !== 'object' || Array.isArray(attrs)) return out
  for (const [name, value] of Object.entries(attrs as AppletAttrs)) {
    const key = name.trim().toLowerCase()
    if (APPLET_ALLOWED_ATTRS.has(key) && typeof value === 'string' && value.trim()) {
      out[key] = value.trim().slice(0, 500)
    }
  }
  return out
}

export function hashAppletCode (code: string): string {
  let value = 2166136261
  for (let index = 0; index < code.length; index++) {
    value ^= code.charCodeAt(index)
    value = Math.imul(value, 16777619)
  }
  return (value >>> 0).toString(36)
}

/**
 * Applet 沙箱渲染组件（原由 scripts/patch.mjs 在压缩后的 main/index.js 上做字符串替换注入，现下沉到源码构建）。
 *
 * 安全约束完整保留：
 * - 沙箱 iframe `sandbox="allow-scripts allow-forms allow-modals"`（无 allow-same-origin，opaque origin `'null'`）；
 * - 只接受 `event.source === 当前 iframe.contentWindow` 且 `event.origin === 'null'` 的消息；
 * - `data.source === 'yn-repl-applet'` 且 `data.id === props.appletId` 才处理；
 * - toast 限流 10 次/秒（文案 ≤2000 字、timeout 20ms~10s 夹取），resize 限流 60 次/秒（高度 20~20000 夹取）；
 * - 用户 HTML 属性仅放行白名单属性并限长 500 字；
 * - 主题消息发送兼容宿主 `/embed/` 的 `__YN_EMBED_POST_TO_FRAME__` 转发器（存在时优先经宿主桥发送）。
 *
 * 单独放在本模块而非 lib.ts：lib.ts 会被编辑器子页面经 `./vue/helper` 间接引用，避免把宿主端组件混入 editor bundle。
 */
const Applet = ctx.lib.vue.defineComponent({
  name: 'ExtensionReplApplet',
  props: {
    appletId: String,
    code: String,
    attrs: Object,
  },
  setup (props) {
    const iframe = ctx.lib.vue.ref<HTMLIFrameElement | undefined>()
    // 初始即渲染（挂载完成时已错过首轮 VIEW_RENDERED 也不至于空白），后续由 VIEW_BEFORE_REFRESH/DOC_SWITCHED 隐藏、VIEW_RENDERED 恢复
    const visible = ctx.lib.vue.ref(true)
    let toastWindowStart = 0
    let toastWindowCount = 0
    let resizeWindowStart = 0
    let resizeWindowCount = 0
    let messageWindow: Window | null = null

    const show = () => { visible.value = true }
    const hide = () => { visible.value = false }

    const presentation = () => ({
      theme: ctx.theme.getColorScheme() === 'dark' ? 'dark' : 'light',
      palette: document.documentElement.getAttribute('data-palette') || 'blue',
    })

    const postToFrame = (message: Record<string, unknown>) => {
      const element = iframe.value
      const target = element ? element.contentWindow : null
      if (!element || !target) return
      const ownerWindow = element.ownerDocument ? element.ownerDocument.defaultView : window
      const relay = ownerWindow
        ? (ownerWindow as unknown as Record<string, unknown>).__YN_EMBED_POST_TO_FRAME__
        : undefined
      if (ownerWindow && ownerWindow !== window && typeof relay === 'function') {
        ;(relay as (t: Window, m: unknown, transfer: unknown[]) => void)(target, message, [])
      } else {
        target.postMessage(message, '*')
      }
    }

    const sendTheme = () => {
      postToFrame({ source: 'yn-repl-host', id: props.appletId, type: 'theme', ...presentation() })
    }

    const allowToast = () => {
      const now = Date.now()
      if (!toastWindowStart || now - toastWindowStart >= 1000) {
        toastWindowStart = now
        toastWindowCount = 0
      }
      if (toastWindowCount >= 10) return false
      toastWindowCount++
      return true
    }

    const allowResize = () => {
      const now = Date.now()
      if (!resizeWindowStart || now - resizeWindowStart >= 1000) {
        resizeWindowStart = now
        resizeWindowCount = 0
      }
      if (resizeWindowCount >= 60) return false
      resizeWindowCount++
      return true
    }

    const onMessage = (event: MessageEvent) => {
      if (!iframe.value || event.source !== iframe.value.contentWindow || event.origin !== 'null') return
      const data = event.data
      if (!data || typeof data !== 'object' || data.source !== 'yn-repl-applet' || data.id !== props.appletId) return

      if (data.type === 'resize') {
        const height = Number(data.height)
        if (Number.isFinite(height) && allowResize() && iframe.value) {
          iframe.value.height = String(Math.min(20000, Math.max(20, Math.floor(height))))
        }
      } else if (data.type === 'toast' && allowToast()) {
        const type = data.toastType === 'warning' ? 'warning' : 'info'
        const content = String(data.content || '').slice(0, 2000)
        const timeout = Number(data.timeout)
        ctx.ui.useToast().show(type, content, Number.isFinite(timeout) ? Math.min(10000, Math.max(0, timeout)) : undefined)
      }
    }

    const unbindMessageWindow = () => {
      if (messageWindow) {
        messageWindow.removeEventListener('message', onMessage)
        messageWindow = null
      }
    }

    ctx.registerHook('DOC_SWITCHED', hide)
    ctx.registerHook('VIEW_BEFORE_REFRESH', hide)
    ctx.registerHook('VIEW_RENDERED', show)
    ctx.registerHook('THEME_CHANGE', sendTheme)
    ctx.registerHook('PALETTE_CHANGE', sendTheme)

    ctx.lib.vue.watch(iframe, (element) => {
      unbindMessageWindow()
      if (!element) return
      messageWindow = (element.ownerDocument && element.ownerDocument.defaultView) || window
      messageWindow.addEventListener('message', onMessage)
    }, { flush: 'post' })

    ctx.lib.vue.onBeforeUnmount(() => {
      unbindMessageWindow()
      ctx.removeHook('DOC_SWITCHED', hide)
      ctx.removeHook('VIEW_BEFORE_REFRESH', hide)
      ctx.removeHook('VIEW_RENDERED', show)
      ctx.removeHook('THEME_CHANGE', sendTheme)
      ctx.removeHook('PALETTE_CHANGE', sendTheme)
      if (iframe.value) iframe.value.removeAttribute('src')
    })

    return () => {
      if (!visible.value) return null
      const view = presentation()
      const propsAttrs = (props.attrs || {}) as Record<string, unknown>
      const src = getEditorPath('applet.html') +
        '?' + new URLSearchParams({ id: String(props.appletId || ''), theme: view.theme, palette: view.palette }).toString() +
        '#vue-sfc-code=' + encodeURIComponent(String(props.code || ''))

      return ctx.lib.vue.h('iframe', {
        ...propsAttrs,
        ref: iframe,
        title: (propsAttrs.title as string) || 'Vue Repl Applet',
        style: 'width: 100%; border: none; display: block;',
        frameBorder: '0',
        height: '120',
        sandbox: 'allow-scripts allow-forms allow-modals',
        src,
        // 注意必须使用 camelCase onLoad / onError：Vue 3 isOn 为 /^on[^a-z]/，小写 onload 会被当普通属性写成内联 onload="..." 并被 CSP 拦截
        onLoad: sendTheme,
        onError: () => {
          ctx.ui.useToast().show('warning', i18n.t('applet-error'), 4000)
        },
      })
    }
  },
})

export const MarkdownItPlugin = (md: Markdown) => {
  const fallback = md.renderer.rules.fence!.bind(md.renderer.rules)
  const { h } = ctx.lib.vue

  md.renderer.rules.fence = (tokens, idx, options, env: RenderEnv, slf) => {
    const token = tokens[idx]
    const code = token.content.trim()
    const firstLine = code.split('\n')[0].trim()
    if (token.info !== 'vue' || !firstLine.includes('--applet--') || env.safeMode) {
      return fallback(tokens, idx, options, env, slf)
    }

    const appletTitle = firstLine.replace('<!--', '').replace('-->', '').replace('--applet--', '').trim()
    const node = h(Applet as never, {
      appletId: 'repl-' + idx + '-' + hashAppletCode(code),
      code,
      attrs: pickSafeAppletAttrs(token.meta?.attrs),
    })

    if (!appletTitle) {
      return node
    }

    return h('fieldset', { class: 'extension-repl-applet-wrapper' }, [
      h('legend', {}, `Applet: ${appletTitle}`),
      h('div', { class: 'extension-repl-applet' }, [node]),
    ])
  }
}
