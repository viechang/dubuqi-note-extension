import { ctx, registerPlugin } from '@yank-note/runtime-api'

/**
 * 自定义背景扩展（P3 适配版，fork 自 yank-note-extension-background 1.0.3，MIT 许可）。
 *
 * P3 变化与处理：
 * - `webSecurity: true` 下主窗口 CSS `url(file://...)` 被子资源策略拦截，不能再用 `file://` 直链；
 * - 已移除的旧 API `ctx.api.rpc`（Web 非 Electron 分支）彻底删除；
 * - 本地图片通过主进程窄桥 `__YN_BRIDGE__.dialog.readImageDataUrl`（图片扩展白名单 + ≤20MB）读为
 *   `data:image/*;base64,...` URL 写入 CSS（`img-src` 基线允许 `data:`，零跨源、零文件协议子资源）；
 * - 远程背景仅允许 `https:`（D2 CSP `img-src` 允许 `https:`，拦截 `http:` 混合内容）；
 * - 所有 CSS 走 `style-src` 允许的单一内联 `<style>` 元素（不内联任何脚本）。
 */

const PATH_KEY = 'extension-background.path'
const OPACITY_KEY = 'extension-background.opacity'
const STYLE_ID = 'extension-background-style'
const TOGGLE_ACTION = 'extension-background.toggle'

interface BridgeLike {
  dialog?: {
    readImageDataUrl?: (filePath: string) => Promise<string>
  }
}

function getImageBridge (): BridgeLike['dialog'] | undefined {
  const b = (globalThis as unknown as { __YN_BRIDGE__?: BridgeLike }).__YN_BRIDGE__
  return b?.dialog
}

function getStyleElement (): HTMLStyleElement {
  let el = document.getElementById(STYLE_ID) as HTMLStyleElement | null
  if (!el) {
    el = document.createElement('style')
    el.id = STYLE_ID
    document.head.appendChild(el)
  }
  return el
}

function escapeCssUrl (url: string): string {
  return url.replace(/["'\\\r\n]/g, '')
}

registerPlugin({
  name: __EXTENSION_ID__,
  register: async () => {
    const logger = ctx.utils.getLogger('extension-background')
    let seq = 0
    let applying = false

    const applyBackground = async (rawPath: unknown, rawOpacity: unknown) => {
      const currentSeq = ++seq
      const styleEl = getStyleElement()
      const input = typeof rawPath === 'string' ? rawPath.trim() : ''
      const opacity = typeof rawOpacity === 'number' && Number.isFinite(rawOpacity) ? Math.min(2, Math.max(0, rawOpacity)) : 0.3

      if (!input || applying) {
        if (!applying) styleEl.textContent = ''
        return
      }

      applying = true
      try {
        let resolvedUrl = ''
        if (/^https:\/\//i.test(input)) {
          resolvedUrl = input
        } else if (/^http:\/\//i.test(input)) {
          ctx.ui.useToast().show('warning', '远程背景图请使用 HTTPS 地址（内容安全策略 img-src 仅允许 https）', 4000)
        } else if (/^data:image\//i.test(input)) {
          resolvedUrl = input
        } else {
          const dialogBridge = getImageBridge()
          if (!dialogBridge || typeof dialogBridge.readImageDataUrl !== 'function') {
            throw new Error('本地背景图需要桌面端图片读取桥接口（dialog.readImageDataUrl）')
          }
          resolvedUrl = await dialogBridge.readImageDataUrl(input)
        }

        // 异步读取期间若用户又改了路径/开关，丢弃过期结果。
        if (currentSeq !== seq) {
          return
        }

        styleEl.textContent = resolvedUrl
          ? `
#app::before {
    content: "";
    width: 100%;
    height: 100%;
    position: absolute;
    z-index: 1000000;
    pointer-events: none;
    background: url("${escapeCssUrl(resolvedUrl)}") no-repeat center/cover;
    opacity: ${opacity / 2};
}
`
          : ''
      } catch (error: unknown) {
        if (currentSeq === seq) {
          styleEl.textContent = ''
          logger.warn('failed to apply background image', error)
          ctx.ui.useToast().show('warning', '背景图加载失败：' + String(error instanceof Error ? error.message : error), 4000)
        }
      } finally {
        applying = false
      }
    }

    ctx.setting.changeSchema(schema => {
      if (!schema.groups.some(g => g.value === 'appearance')) {
        schema.groups.push({ value: 'appearance', label: 'Appearance' } as never)
      }
      schema.properties[PATH_KEY] = {
        title: 'background: 背景图路径（或 HTTPS 图片 URL）',
        group: 'appearance',
        type: 'string',
        defaultValue: '',
        openDialogOptions: {
          properties: ['openFile'],
          filters: [{ name: '图像文件', extensions: ['jpeg', 'jpg', 'png', 'webp', 'gif', 'svg', 'bmp', 'avif'] }],
        },
      }
      schema.properties[OPACITY_KEY] = {
        title: 'background: 背景图不透明度',
        group: 'appearance',
        type: 'number',
        defaultValue: 0.3,
        format: 'range',
        step: 0.01,
        minimum: 0,
        maximum: 1,
      }
    })

    ctx.action.registerAction({
      name: TOGGLE_ACTION,
      description: 'background: 切换背景图',
      forUser: true,
      keys: ['Shift', 'Alt', 'B'],
      handler: () => {
        const current = ctx.setting.getSetting(PATH_KEY, '')
        if (current) {
          void ctx.setting.setSetting(PATH_KEY, '')
        } else {
          void ctx.setting.setSetting(PATH_KEY, ctx.storage.get('extension-background.last-path', ''))
        }
      },
    })

    // 记录上次非空路径供 toggle 恢复
    ctx.storage.set('extension-background.last-path', ctx.setting.getSetting(PATH_KEY, ''))

    ctx.registerHook('SETTING_CHANGED', ({ changedKeys, settings }: { changedKeys: string[], settings: Record<string, unknown> }) => {
      if (changedKeys.includes(PATH_KEY)) {
        const nextPath = settings[PATH_KEY]
        if (typeof nextPath === 'string' && nextPath.trim()) {
          ctx.storage.set('extension-background.last-path', nextPath.trim())
        }
      }
      if (changedKeys.includes(PATH_KEY) || changedKeys.includes(OPACITY_KEY)) {
        void applyBackground(settings[PATH_KEY], settings[OPACITY_KEY])
      }
    })

    await applyBackground(ctx.setting.getSetting(PATH_KEY, ''), ctx.setting.getSetting(OPACITY_KEY, 0.3))
  },
})
