import type { HostCtx } from './host'

export const messages = {
  en: {
    reload: 'Reload',
    'open-in-new-window': 'Open in new window',
    'export-svg-failed': 'Failed to export SVG',
    'export-png-failed': 'Failed to export PNG (cross-origin images may block canvas export)',
    'completion-list': '/ + Markmap list',
    'completion-fence': '/ ``` Markmap fence',
    previewer: 'Markmap',
  },
  'zh-CN': {
    reload: '重载',
    'open-in-new-window': '在新窗口打开',
    'export-svg-failed': '导出 SVG 失败',
    'export-png-failed': '导出 PNG 失败（跨域图片可能导致画布受限）',
    'completion-list': '/ + Markmap 列表',
    'completion-fence': '/ ``` Markmap 代码块',
    previewer: 'Markmap 思维导图',
  },
  'zh-TW': {
    reload: '重載',
    'open-in-new-window': '在新視窗開啟',
    'export-svg-failed': '匯出 SVG 失敗',
    'export-png-failed': '匯出 PNG 失敗（跨來源圖片可能導致畫布受限）',
    'completion-list': '/ + Markmap 清單',
    'completion-fence': '/ ``` Markmap 程式碼區塊',
    previewer: 'Markmap 思維導圖',
  },
  ru: {
    reload: 'Перезагрузить',
    'open-in-new-window': 'Открыть в новом окне',
    'export-svg-failed': 'Не удалось экспортировать SVG',
    'export-png-failed': 'Не удалось экспортировать PNG (внешние изображения могут ограничивать canvas)',
    'completion-list': '/ + Список Markmap',
    'completion-fence': '/ ``` Блок Markmap',
    previewer: 'Карта Markmap',
  },
} as const

export type MarkmapMessages = typeof messages.en

export function createMarkmapI18n (ctx: HostCtx) {
  return ctx.i18n.createI18n<Record<keyof MarkmapMessages, string>>(messages, 'en')
}
